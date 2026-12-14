import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { project } from "@/db/schema";
import { requireUser } from "@/lib/session";
import { FREE_PROJECT_LIMIT } from "@/lib/plans";
import NewProjectForm from "@/components/NewProjectForm";
import ProjectItem from "@/components/ProjectItem";

export default async function DashboardPage() {
  const user = await requireUser(); // runs on the server, before any HTML is sent
  const projects = await db.select().from(project).where(eq(project.userId, user.id)).orderBy(desc(project.createdAt));
  const isPro = user.plan === "pro";

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">
          Hi, {user.name} {isPro && <span className="ml-2 rounded-full bg-amber-400 px-2 py-0.5 align-middle text-sm font-bold text-slate-900">PRO</span>}
        </h1>
        <Link href="/dashboard/billing" className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold hover:bg-slate-100">
          {isPro ? "Billing" : "Upgrade to Pro"}
        </Link>
      </div>
      <p className="mt-1 text-slate-600">
        {isPro ? "Pro plan: unlimited projects." : `Free plan: ${projects.length} of ${FREE_PROJECT_LIMIT} projects used.`}
      </p>

      <NewProjectForm />

      <ul className="mt-6 space-y-2">
        {projects.map((p) => (
          <ProjectItem key={p.id} project={p} />
        ))}
      </ul>
      {projects.length === 0 && <p className="mt-6 text-center text-slate-500">No projects yet. Create your first one above.</p>}
    </div>
  );
}
