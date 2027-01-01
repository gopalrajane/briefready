"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import AuthShell from "@/components/AuthShell";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const supabase = createClient();
    const { data, error: signUpError } = await supabase.auth.signUp({ email, password });
    setLoading(false);
    if (signUpError) {
      setError(signUpError.message);
      return;
    }
    if (!data.session) {
      setError("Check your email to confirm your account, then log in.");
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
          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-zinc-950">Create your account</h1>
          <p className="mt-2 text-sm text-zinc-600">Turn vague project requests into clear next steps.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-medium text-zinc-700">
            Email
            <input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-3 outline-none transition focus:border-emerald-700 focus:ring-4 focus:ring-emerald-100" />
          </label>
          <label className="block text-sm font-medium text-zinc-700">
            Password
            <input required type="password" minLength={6} autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-3 outline-none transition focus:border-emerald-700 focus:ring-4 focus:ring-emerald-100" />
          </label>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button disabled={loading} className="w-full rounded-lg bg-emerald-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60">
            {loading ? "Creating account…" : "Sign up"}
          </button>
        </form>
        <div className="my-5 flex items-center gap-3 text-xs text-zinc-400"><span className="h-px flex-1 bg-zinc-200" />or<span className="h-px flex-1 bg-zinc-200" /></div>
        <p className="text-center text-sm text-zinc-600">Already have an account? <Link href="/login" className="font-semibold text-emerald-800 hover:underline">Log in</Link></p>
      </section>
    </AuthShell>
  );
}
