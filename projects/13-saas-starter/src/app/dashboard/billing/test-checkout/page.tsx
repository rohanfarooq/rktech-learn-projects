import Link from "next/link";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/session";
import { stripeMock } from "@/lib/stripe";
import { payTestCheckout } from "../actions";

// Our stand-in for Stripe's checkout page. Only exists in TEST MODE.
export default async function TestCheckoutPage() {
  const user = await requireUser();
  if (!stripeMock) redirect("/dashboard/billing");

  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <p className="rounded-lg bg-amber-100 px-3 py-2 text-center text-sm font-bold text-amber-900">
        TEST MODE: mock Stripe checkout. No real card, no real money.
      </p>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
        <p className="text-slate-600">LaunchPad Pro</p>
        <p className="text-3xl font-extrabold">$9 / month</p>
        <p className="mt-2 text-sm text-slate-500">Paying as {user.email}</p>
        <form action={payTestCheckout} className="mt-6">
          <button className="w-full rounded-lg bg-indigo-600 py-2.5 font-semibold text-white hover:bg-indigo-700">Pay $9 (test mode)</button>
        </form>
        <Link href="/dashboard/billing" className="mt-3 block text-center text-sm text-slate-500 hover:underline">Cancel</Link>
      </div>
    </div>
  );
}
