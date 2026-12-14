export default function Loading() {
  return (
    <div className="mx-auto max-w-3xl animate-pulse px-4 py-10">
      <div className="h-9 w-48 rounded bg-slate-200" />
      <div className="mt-6 h-10 rounded bg-slate-200" />
      <div className="mt-6 space-y-2">
        <div className="h-14 rounded-xl bg-slate-200" />
        <div className="h-14 rounded-xl bg-slate-200" />
      </div>
    </div>
  );
}
