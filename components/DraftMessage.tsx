"use client";

import { useState } from "react";

export default function DraftMessage({ message, onRegenerate, loading = false }: { message: string; onRegenerate?: () => void; loading?: boolean }) {
  const [copied, setCopied] = useState(false);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-zinc-900">Draft client message</h2>
          <p className="mt-1 text-[11px] text-zinc-500">A polite follow-up about the open questions.</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {onRegenerate && <button onClick={onRegenerate} disabled={loading} className="rounded-lg border border-zinc-200 px-2.5 py-1.5 text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 disabled:opacity-50">↻ Regenerate</button>}
          <button onClick={copyMessage} className="rounded-lg border border-zinc-300 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-700 transition hover:bg-zinc-50">{copied ? "✓ Copied" : "Copy"}</button>
        </div>
      </div>
      <textarea readOnly value={message} rows={4} aria-label="Draft client message" className="mt-3 w-full resize-y rounded-lg border border-zinc-200 bg-[#fafbfa] p-3 text-xs leading-5 text-zinc-700" />
    </section>
  );
}
