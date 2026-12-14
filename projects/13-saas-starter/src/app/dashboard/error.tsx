"use client";

export default function DashboardError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto mt-16 max-w-md rounded-2xl border border-red-200 bg-white p-6 text-center">
      <h2 className="text-xl font-bold">Something went wrong</h2>
      <p className="mt-2 text-slate-600">We couldn&apos;t load your dashboard. {error.digest && `(code ${error.digest})`}</p>
      <button onClick={reset} className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white">
        Try again
      </button>
    </div>
  );
}
