"use server";
import { and, count, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { project } from "@/db/schema";
import { requireUser } from "@/lib/session";
import { canCreateProject } from "@/lib/plans";

export type FormState = { error?: string } | undefined;

const nameSchema = z.string().trim().min(1, "Give your project a name").max(60, "Keep it under 60 characters");

export async function createProject(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser(); // never trust the browser: check again on the server
  const parsed = nameSchema.safeParse(formData.get("name"));
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const [{ total }] = await db.select({ total: count() }).from(project).where(eq(project.userId, user.id));
  if (!canCreateProject(user.plan, total)) {
    return { error: "Free plan limit reached. Upgrade to Pro for unlimited projects." };
  }

  await db.insert(project).values({ name: parsed.data, userId: user.id });
  revalidatePath("/dashboard");
}

export async function renameProject(id: number, formData: FormData) {
  const user = await requireUser();
  const parsed = nameSchema.safeParse(formData.get("name"));
  if (!parsed.success) return;
  // "and userId" = you can only change YOUR projects
  await db.update(project).set({ name: parsed.data }).where(and(eq(project.id, id), eq(project.userId, user.id)));
  revalidatePath("/dashboard");
}

export async function deleteProject(id: number) {
  const user = await requireUser();
  await db.delete(project).where(and(eq(project.id, id), eq(project.userId, user.id)));
  revalidatePath("/dashboard");
}
