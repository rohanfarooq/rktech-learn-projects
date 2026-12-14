"use client";
import { useState } from "react";
import type { Project } from "@/db/schema";
import { deleteProject, renameProject } from "@/app/dashboard/actions";

export default function ProjectItem({ project }: { project: Project }) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <li className="rounded-xl border border-slate-200 bg-white p-3">
        <form
          action={async (formData) => {
            await renameProject(project.id, formData);
            setEditing(false);
          }}
          className="flex gap-2"
        >
          <input name="name" defaultValue={project.name} autoFocus className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5" />
          <button className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white">Save</button>
          <button type="button" onClick={() => setEditing(false)} className="rounded-lg border px-3 py-1.5 text-sm">Cancel</button>
        </form>
      </li>
    );
  }

  return (
    <li className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3">
      <span className="font-medium">{project.name}</span>
      <span className="flex gap-2">
        <button onClick={() => setEditing(true)} className="rounded-lg border px-3 py-1.5 text-sm hover:bg-slate-100">Rename</button>
        <button onClick={() => deleteProject(project.id)} className="rounded-lg border border-red-200 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50">
          Delete
        </button>
      </span>
    </li>
  );
}
