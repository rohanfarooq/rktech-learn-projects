"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function AuthForm({ mode, github }: { mode: "sign-in" | "sign-up"; github: boolean }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    setPending(true);
    setError(null);
    const { error } =
      mode === "sign-up"
        ? await authClient.signUp.email({ name: String(form.get("name")), email, password })
        : await authClient.signIn.email({ email, password });
    setPending(false);
    if (error) return setError(error.message ?? "Something went wrong");
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="mx-auto mt-16 max-w-sm rounded-2xl border border-slate-200 bg-white p-6">
      <h1 className="text-2xl font-bold">{mode === "sign-up" ? "Create your account" : "Welcome back"}</h1>
      <form onSubmit={onSubmit} className="mt-6 space-y-3">
        {mode === "sign-up" && <input name="name" required placeholder="Your name" className="w-full rounded-lg border border-slate-300 px-3 py-2" />}
        <input name="email" type="email" required placeholder="you@example.com" className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        <input name="password" type="password" required minLength={8} placeholder="Password (8+ characters)" className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        {error && <p role="alert" className="text-sm font-medium text-red-600">{error}</p>}
        <button disabled={pending} className="w-full rounded-lg bg-indigo-600 py-2 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
          {pending ? "Please wait..." : mode === "sign-up" ? "Sign up" : "Sign in"}
        </button>
      </form>
      {github && (
        <button
          onClick={() => authClient.signIn.social({ provider: "github", callbackURL: "/dashboard" })}
          className="mt-3 w-full rounded-lg border border-slate-300 py-2 font-semibold hover:bg-slate-100"
        >
          Continue with GitHub
        </button>
      )}
      <p className="mt-4 text-center text-sm text-slate-600">
        {mode === "sign-up" ? (
          <>Already have an account? <Link href="/sign-in" className="font-semibold text-indigo-600">Sign in</Link></>
        ) : (
          <>New here? <Link href="/sign-up" className="font-semibold text-indigo-600">Create an account</Link></>
        )}
      </p>
    </div>
  );
}
