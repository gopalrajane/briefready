import type { ReactNode } from "react";

export default function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f3f6f5] p-4 sm:p-8">
      <section className="grid w-full max-w-6xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_24px_70px_-36px_rgba(10,46,37,0.35)] md:min-h-[650px] md:grid-cols-[1.02fr_0.98fr]">
        <aside className="relative flex min-h-[280px] flex-col justify-between overflow-hidden bg-gradient-to-br from-[#075b4a] via-[#064c42] to-[#073d3d] p-7 text-white sm:p-10 md:min-h-0 md:p-12">
          <svg aria-hidden="true" viewBox="0 0 620 390" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-[26%] h-[48%] w-full opacity-60">
            <defs>
              <linearGradient id="briefready-line" x1="0" x2="1">
                <stop offset="0" stopColor="#68d9b2" stopOpacity="0.15" />
                <stop offset="0.65" stopColor="#68d9b2" />
                <stop offset="1" stopColor="#a0f3d2" />
              </linearGradient>
            </defs>
            <path d="M0 65H620M0 130H620M0 195H620M0 260H620M0 325H620M80 0V390M160 0V390M240 0V390M320 0V390M400 0V390M480 0V390M560 0V390" stroke="#b8e9d9" strokeOpacity=".1" />
            <path d="M0 285C55 270 74 282 118 245S185 245 226 263 290 304 330 254 390 186 434 216 491 262 526 178 580 141 620 100" fill="none" stroke="url(#briefready-line)" strokeWidth="4" />
            <path d="M0 322C80 300 110 332 171 293S254 289 300 318 394 306 445 276 526 289 620 230" fill="none" stroke="#a0f3d2" strokeOpacity=".25" strokeWidth="2" />
          </svg>
          <div className="relative z-10 flex items-center gap-2.5 text-lg font-semibold tracking-tight">
            <span className="grid size-8 place-items-center rounded-lg bg-white/15 ring-1 ring-white/20">
              <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true"><path d="M7 3.75h7l4.25 4.5v11A1.75 1.75 0 0 1 16.5 21h-9A1.75 1.75 0 0 1 5.75 19.25v-13A2.5 2.5 0 0 1 8.25 3.75Z" stroke="currentColor" strokeWidth="1.7"/><path d="M13.5 4v4.75h4.25M8.5 14l2.2 2.2 4.8-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7"/></svg>
            </span>
            BriefReady
          </div>
          <div className="relative z-10 mt-12 max-w-md md:mt-0">
            <p className="text-sm font-medium text-emerald-100">A better start to every project</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Turn chaotic client briefs into clear, ready-to-build scopes.</h2>
            <ul className="mt-7 space-y-3 text-sm text-emerald-50">
              <li className="flex items-center gap-3"><span className="grid size-6 place-items-center rounded-md bg-white/10">↗</span>Instant scope extraction</li>
              <li className="flex items-center gap-3"><span className="grid size-6 place-items-center rounded-md bg-white/10">⌗</span>Gap identification</li>
              <li className="flex items-center gap-3"><span className="grid size-6 place-items-center rounded-md bg-white/10">✓</span>Client-ready follow-up</li>
            </ul>
          </div>
          <p className="relative z-10 mt-10 text-xs text-emerald-100/70">Clarity for the work ahead.</p>
        </aside>
        <div className="flex items-center justify-center px-6 py-10 sm:px-12 md:px-14">{children}</div>
      </section>
    </main>
  );
}
