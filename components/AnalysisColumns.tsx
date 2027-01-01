import type { Analysis } from "@/lib/gemini";

const columns = [
  { key: "confirmed", title: "Confirmed by Client", note: "Verified details", style: "border-emerald-200 bg-[#f0faf5]", badge: "bg-white text-emerald-800 ring-1 ring-emerald-200", icon: "✓" },
  { key: "missing", title: "Missing / Needs Clarifying", note: "Open questions", style: "border-amber-200 bg-[#fffaf0]", badge: "bg-white text-amber-900 ring-1 ring-amber-200", icon: "!" },
  { key: "suggestions", title: "Our Suggestions", note: "AI generated", style: "border-blue-200 bg-[#f3f7ff]", badge: "bg-white text-blue-800 ring-1 ring-blue-200", icon: "✦" },
] as const;

export default function AnalysisColumns({ analysis }: { analysis: Analysis }) {
  return (
    <section aria-label="Brief analysis" className="grid items-start gap-3 lg:grid-cols-3">
      {columns.map((column) => {
        const items = analysis[column.key];
        return (
          <article key={column.key} className={`rounded-xl border p-3.5 ${column.style}`}>
            <div className="mb-3 flex min-h-11 items-center gap-2">
              <span className={`grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold ${column.badge}`}>{column.icon}</span>
              <div className="min-w-0">
                <h2 className="text-sm font-semibold leading-5 text-zinc-900">{column.title}</h2>
                <p className="text-[11px] text-zinc-500">{column.note}</p>
              </div>
            </div>
            {items.length ? (
              <ul className="space-y-2">
                {items.map((item, index) => (
                  <li key={`${column.key}-${index}`} className="rounded-lg border border-white bg-white/90 p-2.5 text-xs leading-5 text-zinc-800 shadow-[0_1px_2px_rgba(20,30,25,0.04)]">
                    <p className="font-medium">{item.text}</p>
                    {column.key === "confirmed" && "quote" in item && <p className="mt-1.5 border-l-2 border-emerald-300 pl-2 text-[11px] italic leading-4 text-zinc-500">“{item.quote}”</p>}
                  </li>
                ))}
              </ul>
            ) : <p className="rounded-lg border border-white bg-white/80 p-3 text-xs text-zinc-500">Nothing here.</p>}
          </article>
        );
      })}
    </section>
  );
}
