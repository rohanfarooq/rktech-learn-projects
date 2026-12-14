"use server";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { user as userTable } from "@/db/schema";
import { requireUser } from "@/lib/session";
import { stripe, stripeMock } from "@/lib/stripe";

export async function startCheckout() {
  const user = await requireUser();

  if (stripeMock) {
    // TEST MODE: a fake customer id, then our own test checkout page
    if (!user.stripeCustomerId) {
      await db.update(userTable).set({ stripeCustomerId: `cus_test_${user.id}` }).where(eq(userTable.id, user.id));
    }
    redirect("/dashboard/billing/test-checkout");
  }

  const origin = (await headers()).get("origin") ?? process.env.BETTER_AUTH_URL;

  // one Stripe customer per user, saved so we can find them again
  let customerId = user.stripeCustomerId;
  if (!customerId) {
    const customer = await stripe.customers.create({ email: user.email, metadata: { userId: user.id } });
    customerId = customer.id;
    await db.update(userTable).set({ stripeCustomerId: customerId }).where(eq(userTable.id, user.id));
  }

  const checkout = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    line_items: [{ price: process.env.STRIPE_PRICE_ID, quantity: 1 }],
    client_reference_id: user.id, // the webhook uses this to know WHO paid
    success_url: `${origin}/dashboard/billing?success=1`,
    cancel_url: `${origin}/dashboard/billing`,
  });

  redirect(checkout.url!);
}

// TEST MODE only: send our webhook a signed event, the same shape Stripe sends.
async function sendTestEvent(type: string, object: Record<string, unknown>) {
  if (!stripeMock) throw new Error("Test events only work in test mode");
  const payload = JSON.stringify({ id: `evt_test_${Date.now()}`, object: "event", type, data: { object } });
  const signature = stripe.webhooks.generateTestHeaderString({ payload, secret: process.env.STRIPE_WEBHOOK_SECRET! });
  const res = await fetch(`${process.env.BETTER_AUTH_URL}/api/stripe/webhook`, {
    method: "POST",
    body: payload,
    headers: { "content-type": "application/json", "stripe-signature": signature },
  });
  if (!res.ok) throw new Error(`Webhook said ${res.status}`);
}

export async function payTestCheckout() {
  const user = await requireUser();
  await sendTestEvent("checkout.session.completed", {
    id: `cs_test_${Date.now()}`,
    object: "checkout.session",
    client_reference_id: user.id,
    customer: user.stripeCustomerId,
  });
  redirect("/dashboard/billing?success=1");
}

export async function cancelTestSubscription() {
  const user = await requireUser();
  await sendTestEvent("customer.subscription.deleted", { id: `sub_test_${Date.now()}`, object: "subscription", customer: user.stripeCustomerId });
  redirect("/dashboard/billing");
}
