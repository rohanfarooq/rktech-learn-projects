import { eq } from "drizzle-orm";
import type Stripe from "stripe";
import { db } from "@/db";
import { user } from "@/db/schema";
import { stripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const body = await request.text(); // the RAW body: needed to check the signature
  const signature = request.headers.get("stripe-signature");
  if (!signature) return new Response("Missing signature", { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return new Response("Invalid signature", { status: 400 }); // not from Stripe: ignore it
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    if (session.client_reference_id) {
      await db.update(user).set({ plan: "pro" }).where(eq(user.id, session.client_reference_id));
    }
  }

  if (event.type === "customer.subscription.deleted") {
    const sub = event.data.object;
    const customerId = typeof sub.customer === "string" ? sub.customer : sub.customer.id;
    await db.update(user).set({ plan: "free" }).where(eq(user.stripeCustomerId, customerId));
  }

  return Response.json({ received: true });
}
