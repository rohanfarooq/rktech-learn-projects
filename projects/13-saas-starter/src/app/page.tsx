import Link from "next/link";
import { FREE_PROJECT_LIMIT } from "@/lib/plans";

const plans = [
  { name: "Free", price: "$0", features: [`Up to ${FREE_PROJECT_LIMIT} projects`, "Email login", "Your data in Postgres"] },
  { name: "Pro", price: "$9/mo", features: ["Unlimited projects", "Pro badge", "Support the maker"], highlight: true },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <section className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Ship your SaaS this weekend</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
          LaunchPad gives you login, a Postgres database and Stripe payments, ready to build on.
        </p>
        <Link href="/sign-up" className="mt-8 inline-block rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700">
          Start for free
        </Link>
      </section>

      <section id="pricing" className="mt-16 grid gap-6 sm:grid-cols-2">
        {plans.map((plan) => (
          <div key={plan.name} className={`rounded-2xl border bg-white p-6 ${plan.highlight ? "border-indigo-500 shadow-lg" : "border-slate-200"}`}>
            <h2 className="text-xl font-bold">{plan.name}</h2>
            <p className="mt-2 text-3xl font-extrabold">{plan.price}</p>
            <ul className="mt-4 space-y-2 text-slate-600">
              {plan.features.map((f) => (
                <li key={f}>✓ {f}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
