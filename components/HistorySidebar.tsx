type BriefSummary = { id: string; title: string; created_at: string };

export default function HistorySidebar({ briefs, activeId, onSelect, onNewBrief }: {
  briefs: BriefSummary[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNewBrief: () => void;
}) {
  return (
    <aside className="flex max-h-64 flex-col rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-[0_8px_24px_-20px_rgba(20,40,34,0.3)] lg:sticky lg:top-5 lg:h-[calc(100vh-6.5rem)] lg:max-h-none">
      <div className="flex items-center justify-between gap-2 px-1">
        <h2 className="text-sm font-semibold text-zinc-900">Your briefs</h2>
        <button onClick={onNewBrief} className="rounded-lg bg-emerald-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-800">+ New brief</button>
      </div>
      {briefs.length ? (
        <ul className="mt-3 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto">
          {briefs.map((brief) => (
            <li key={brief.id}>
              <button onClick={() => onSelect(brief.id)} aria-current={brief.id === activeId ? "true" : undefined} className={`w-full rounded-xl px-3 py-3 text-left transition ${brief.id === activeId ? "bg-emerald-50 text-emerald-950 ring-1 ring-emerald-200" : "text-zinc-700 hover:bg-zinc-50"}`}>
                <span className="block truncate text-[13px] font-medium">{brief.title}</span>
                <time dateTime={brief.created_at} className="mt-1 block text-xs text-zinc-500">{new Date(brief.created_at).toLocaleDateString()}</time>
              </button>
            </li>
          ))}
        </ul>
      ) : <p className="px-2 py-4 text-sm text-zinc-500">Your saved briefs will appear here.</p>}
    </aside>
  );
}
