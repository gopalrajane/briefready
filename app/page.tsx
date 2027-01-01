"use client";

import { useEffect, useState } from "react";
import AnalysisColumns from "@/components/AnalysisColumns";
import DraftMessage from "@/components/DraftMessage";
import HistorySidebar from "@/components/HistorySidebar";
import PasteBox from "@/components/PasteBox";
import type { Analysis } from "@/lib/gemini";
import { createClient } from "@/lib/supabase/client";

type Brief = {
  id: string;
  user_id: string;
  title: string;
  original_request: string;
  analysis: Analysis;
  draft_message: string;
  created_at: string;
};

export default function Home() {
  const [email, setEmail] = useState("");
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeBrief, setActiveBrief] = useState<Brief | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [history, setHistory] = useState<Brief[]>([]);

  useEffect(() => {
    let mounted = true;
    async function loadBriefs() {
      const supabase = createClient();
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        if (mounted) setError("Your session could not be loaded. Please log in again.");
        return;
      }
      const { data, error: briefsError } = await supabase
        .from("briefs")
        .select("id, user_id, title, original_request, analysis, draft_message, created_at")
        .order("created_at", { ascending: false });
      if (!mounted) return;
      setEmail(user.email ?? "");
      if (briefsError) {
        setError("Could not load your saved briefs.");
        return;
      }
      setHistory((data ?? []) as Brief[]);
    }
    void loadBriefs();
    return () => { mounted = false; };
  }, []);

  async function analyze() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ originalText: value, ...(activeBrief ? { briefId: activeBrief.id } : {}) }),
      });
      const result = await response.json() as { brief?: Brief; error?: string };
      if (!response.ok || !result.brief) throw new Error(result.error ?? "Unable to analyze this brief.");
      const brief = result.brief;
      setActiveBrief(brief);
      setHistory((current) => [brief, ...current.filter((item) => item.id !== brief.id)]);
      setIsEditing(false);
    } catch (analyzeError) {
      setError(analyzeError instanceof Error ? analyzeError.message : "Unable to analyze this brief.");
    } finally {
      setLoading(false);
    }
  }

  async function logOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.assign("/login");
  }

  function selectBrief(id: string) {
    const brief = history.find((item) => item.id === id);
    if (brief) {
      setError("");
      setActiveBrief(brief);
      setValue(brief.original_request);
      setIsEditing(false);
    }
  }

  function startNewBrief() {
    setActiveBrief(null);
    setValue("");
    setError("");
    setIsEditing(true);
  }

  function editActiveBrief() {
    setIsEditing(true);
    requestAnimationFrame(() => document.getElementById("client-request")?.focus());
  }

  const confirmedCount = activeBrief?.analysis.confirmed.length ?? 0;
  const missingCount = activeBrief?.analysis.missing.length ?? 0;
  const readiness = confirmedCount + missingCount === 0
    ? 100
    : Math.round((confirmedCount / (confirmedCount + missingCount)) * 100);

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900">
      <header className="border-b border-zinc-200 bg-white shadow-sm">
        <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 px-[clamp(12px,3vw,40px)] py-4">
          <a href="/" className="flex items-center gap-2 text-base font-bold tracking-tight text-emerald-900">
            <span className="grid size-8 place-items-center rounded-lg bg-emerald-700 text-white">
              <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true"><path d="M7 3.75h7l4.25 4.5v11A1.75 1.75 0 0 1 16.5 21h-9A1.75 1.75 0 0 1 5.75 19.25v-13A2.5 2.5 0 0 1 8.25 3.75Z" stroke="currentColor" strokeWidth="1.7"/><path d="M13.5 4v4.75h4.25M8.5 14l2.2 2.2 4.8-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7"/></svg>
            </span>
            <span className="text-emerald-900">BriefReady</span>
          </a>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden max-w-56 truncate text-zinc-600 sm:inline">{email}</span>
            <button onClick={logOut} className="rounded-lg border border-zinc-300 px-3 py-2 font-medium text-zinc-700 transition hover:bg-zinc-50">Log out</button>
          </div>
        </div>
      </header>
      <div className="mx-auto grid w-full max-w-[1600px] gap-4 px-[clamp(12px,3vw,40px)] py-5 sm:gap-5 lg:grid-cols-[clamp(190px,18vw,270px)_minmax(0,1fr)] xl:gap-6">
        <div>
          <HistorySidebar briefs={history} activeId={activeBrief?.id ?? null} onSelect={selectBrief} onNewBrief={startNewBrief} />
        </div>
        <div className="min-w-0">
          {error && <p role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
          <div className="w-full min-w-0">
            {activeBrief ? (
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div className="min-w-0">
                  <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-[11px] text-zinc-500">
                    <span>Dashboard</span><span aria-hidden="true">›</span><span>Client briefs</span><span aria-hidden="true">›</span><span className="max-w-40 truncate font-medium text-zinc-700">{activeBrief.title}</span>
                  </nav>
                  <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">{activeBrief.title}</h1>
                  <p className="mt-1 text-xs text-zinc-500">Last analyzed {new Date(activeBrief.created_at).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">△ Brief readiness: {readiness}% <span className="font-normal">· {missingCount} gaps</span></span>
                  {!isEditing && <button onClick={editActiveBrief} className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50">Edit request</button>}
                </div>
              </div>
            ) : (
              <div className="mb-6">
                <p className="text-sm font-medium text-emerald-800">A clearer brief starts here</p>
                <h1 className="mt-1 text-3xl font-semibold tracking-tight">Get aligned before you begin.</h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600">Separate what your client confirmed from the questions to ask and ideas to consider.</p>
              </div>
            )}
            <PasteBox
              value={value}
              onChange={setValue}
              onAnalyze={analyze}
              loading={loading}
              readOnly={loading || (Boolean(activeBrief) && !isEditing)}
              submitLabel={activeBrief ? "Update this brief" : "Analyze brief"}
              compact={Boolean(activeBrief)}
            />
            {activeBrief ? (
              <section aria-label="Selected brief analysis" className="mt-6 space-y-5">
                <AnalysisColumns analysis={activeBrief.analysis} />
                <DraftMessage message={activeBrief.draft_message} onRegenerate={analyze} loading={loading} />
              </section>
            ) : (
              <div className="mt-5 rounded-2xl border border-dashed border-zinc-300 bg-white/70 px-5 py-8 text-center">
                {loading ? (
                  <>
                    <p className="font-medium text-zinc-700">Reading the brief and preparing your analysis…</p>
                    <p className="mt-1 text-sm text-zinc-500">Longer requests can take a little more time.</p>
                  </>
                ) : (
                  <>
                    <p className="font-medium text-zinc-700">Your analysis will appear here</p>
                    <p className="mt-1 text-sm text-zinc-500">Your pasted request stays in the box while it is being analyzed.</p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
