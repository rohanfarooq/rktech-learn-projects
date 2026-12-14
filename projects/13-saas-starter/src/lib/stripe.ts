import "server-only";
import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_missing", {
  // optional: point at a local stripe-mock while testing (STRIPE_API_HOST=localhost:12111)
  ...(process.env.STRIPE_API_HOST
    ? { host: process.env.STRIPE_API_HOST.split(":")[0], port: Number(process.env.STRIPE_API_HOST.split(":")[1]), protocol: "http" as const }
    : {}),
});

// TEST MODE switch. STRIPE_MOCK=true: no Stripe account, no card, no real money.
// Checkout happens on our own /dashboard/billing/test-checkout page, which sends a SIGNED
// test event to our real webhook, exactly like Stripe would.
export const stripeMock = process.env.STRIPE_MOCK === "true";
