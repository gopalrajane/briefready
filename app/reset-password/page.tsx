"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import AuthShell from "@/components/AuthShell";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) {
        setError(updateError.message);
        return;
      }
      await supabase.auth.signOut();
      router.replace("/login?password-reset=success");
      router.refresh();
    } catch {
      setError("Your reset link may have expired. Request a new one and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell>
      <section className="w-full max-w-sm">
        <div className="mb-7">
          <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">CLIENT BRIEF WORKSPACE</span>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-zinc-950">Choose a new password</h1>
          <p className="mt-2 text-sm text-zinc-600">Use at least 8 characters for your new password.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-medium text-zinc-700">
            New password
            <input required minLength={8} type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-3 outline-none transition focus:border-emerald-700 focus:ring-4 focus:ring-emerald-100" />
          </label>
          <label className="block text-sm font-medium text-zinc-700">
            Confirm new password
            <input required minLength={8} type="password" autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-3 outline-none transition focus:border-emerald-700 focus:ring-4 focus:ring-emerald-100" />
          </label>
          {error && <p role="alert" className="text-sm text-red-700">{error} If needed, <Link href="/forgot-password" className="font-semibold underline">request a new reset link</Link>.</p>}
          <button disabled={loading} className="w-full rounded-lg bg-emerald-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60">
            {loading ? "Updating password…" : "Update password"}
          </button>
        </form>
      </section>
    </AuthShell>
  );
}
