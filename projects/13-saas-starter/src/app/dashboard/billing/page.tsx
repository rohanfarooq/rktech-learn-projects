import Link from "next/link";
import { requireUser } from "@/lib/session";
import { stripeMock } from "@/lib/stripe";
import { cancelTestSubscription, startCheckout } from "./actions";

export default async function BillingPage({ searchParams }: PageProps<"/dashboard/billing">) {
  const user = await requireUser();
  const { success } = await searchParams;
  const isPro = user.plan === "pro";

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <Link href="/dashboard" className="text-sm text-indigo-600">← Back to dashboard</Link>
      <h1 className="mt-2 text-3xl font-bold">
        Billing {stripeMock && <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 align-middle text-sm font-bold text-amber-900">TEST MODE</span>}
      </h1>
      {success && !isPro && (
        <p className="mt-4 rounded-lg bg-amber-50 p-3 text-amber-800">Payment received. Your Pro plan turns on in a few seconds, refresh this page.</p>
      )}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
        <p className="text-slate-600">Current plan</p>
        <p className="text-2xl font-bold">{isPro ? "Pro" : "Free"}</p>
        {isPro ? (
          <>
            <p className="mt-4 text-emerald-700">You have unlimited projects. Thank you!</p>
            {stripeMock && (
              <form action={cancelTestSubscription} className="mt-4">
                <button className="w-full rounded-lg border border-slate-300 py-2 text-sm font-semibold hover:bg-slate-100">Cancel Pro (test mode)</button>
              </form>
            )}
          </>
        ) : (
          <form action={startCheckout} className="mt-4">
            <button className="w-full rounded-lg bg-indigo-600 py-2.5 font-semibold text-white hover:bg-indigo-700">Upgrade to Pro: $9/month</button>
          </form>
        )}
      </div>
    </div>
  );
}
