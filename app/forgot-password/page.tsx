"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import AuthShell from "@/components/AuthShell";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("error") === "reset-link-invalid") {
      setError("That reset link is invalid or expired. Request a new link and try again.");
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const supabase = createClient();
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
      const redirectTo = new URL("/auth/callback", siteUrl);
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: redirectTo.toString(),
      });

      if (resetError) {
        setError(resetError.message);
      } else {
        setMessage("If an account exists for this email, a password reset link is on its way. Check your inbox and spam folder.");
      }
    } catch {
      setError("We could not send the reset email right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell>
      <section className="w-full max-w-sm">
        <div className="mb-7">
          <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">CLIENT BRIEF WORKSPACE</span>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-zinc-950">Reset your password</h1>
          <p className="mt-2 text-sm text-zinc-600">Enter the email linked to your account and we’ll send you a secure reset link.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-medium text-zinc-700">
            Email
            <input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-3 outline-none transition focus:border-emerald-700 focus:ring-4 focus:ring-emerald-100" />
          </label>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          {message && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">{message}</p>}
          <button disabled={loading} className="w-full rounded-lg bg-emerald-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60">
            {loading ? "Sending reset link…" : "Send reset link"}
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-zinc-600"><Link href="/login" className="font-semibold text-emerald-800 hover:underline">Back to log in</Link></p>
      </section>
    </AuthShell>
  );
}
