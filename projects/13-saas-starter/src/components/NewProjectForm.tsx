"use client";
import { useActionState } from "react";
import { createProject } from "@/app/dashboard/actions";

export default function NewProjectForm() {
  const [state, action, pending] = useActionState(createProject, undefined);
  return (
    <form action={action} className="mt-6 flex flex-wrap gap-2">
      <input name="name" placeholder="New project name" className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2" />
      <button disabled={pending} className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
        {pending ? "Adding..." : "Add project"}
      </button>
      {state?.error && <p role="alert" className="basis-full text-sm font-medium text-red-600">{state.error}</p>}
    </form>
  );
}
