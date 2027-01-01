"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import AuthShell from "@/components/AuthShell";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("password-reset") === "success") {
      setNotice("Your password was updated. Log in with your new password.");
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (signInError) {
      setError(signInError.message);
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <AuthShell>
      <section className="w-full max-w-sm">
        <div className="mb-7">
          <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">CLIENT BRIEF WORKSPACE</span>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-zinc-950">Welcome back</h1>
          <p className="mt-2 text-sm text-zinc-600">Log in to clarify your next client brief.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-medium text-zinc-700">
            Email
            <input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-3 outline-none transition focus:border-emerald-700 focus:ring-4 focus:ring-emerald-100" />
          </label>
          <label className="block text-sm font-medium text-zinc-700">
            Password
            <input required type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-3 outline-none transition focus:border-emerald-700 focus:ring-4 focus:ring-emerald-100" />
          </label>
          <div className="-mt-1 text-right">
            <Link href="/forgot-password" className="text-sm font-medium text-emerald-800 hover:underline">
              Forgot password?
            </Link>
          </div>
          {notice && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">{notice}</p>}
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button disabled={loading} className="w-full rounded-lg bg-emerald-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60">
            {loading ? "Logging in…" : "Log in"}
          </button>
        </form>
        <div className="my-5 flex items-center gap-3 text-xs text-zinc-400"><span className="h-px flex-1 bg-zinc-200" />or<span className="h-px flex-1 bg-zinc-200" /></div>
        <p className="text-center text-sm text-zinc-600">New to BriefReady? <Link href="/signup" className="font-semibold text-emerald-800 hover:underline">Create an account</Link></p>
      </section>
    </AuthShell>
  );
}
