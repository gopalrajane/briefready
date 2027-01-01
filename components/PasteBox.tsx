type PasteBoxProps = {
  value: string;
  onChange: (value: string) => void;
  onAnalyze: () => void;
  loading: boolean;
  readOnly?: boolean;
  submitLabel?: string;
  compact?: boolean;
};

export default function PasteBox({ value, onChange, onAnalyze, loading, readOnly = false, submitLabel = "Analyze brief", compact = false }: PasteBoxProps) {
  return (
    <section className={`rounded-2xl border border-zinc-200 bg-white shadow-sm ${compact ? "p-4" : "p-5 sm:p-6"}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor="client-request" className="block text-sm font-semibold text-zinc-900">{compact ? "Client request" : "Paste the client’s project request"}</label>
        {compact && <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-800">Saved brief</span>}
      </div>
      {readOnly && <p className="mt-1 text-xs text-zinc-500">Read-only. Click “Edit request” to make changes.</p>}
      <textarea
        id="client-request"
        value={value}
        onChange={(event) => onChange(event.target.value.slice(0, 5000))}
        maxLength={5000}
        readOnly={readOnly}
        rows={compact ? 4 : 7}
        placeholder="Paste the project request here…"
        className={`mt-3 w-full resize-y rounded-xl border border-zinc-300 p-3 text-sm leading-6 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 ${readOnly ? "bg-zinc-50" : "bg-white"}`}
      />
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="text-xs text-zinc-500">{value.length}/5000 characters</span>
        <button onClick={onAnalyze} disabled={loading || !value.trim()} className="rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50">
          {loading ? "Analyzing…" : submitLabel}
        </button>
      </div>
    </section>
  );
}
