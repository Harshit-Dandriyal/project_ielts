const modules = [
  { name: "Reading", score: 7.5, color: "bg-indigo-500" },
  { name: "Listening", score: 8.0, color: "bg-violet-500" },
  { name: "Writing", score: 6.5, color: "bg-sky-500" },
  { name: "Speaking", score: 7.0, color: "bg-emerald-500" },
];

export function HeroDashboardPreview() {
  return (
    <div className="relative">
      <div
        className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-violet-500/10 to-emerald-500/20 blur-2xl"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl shadow-slate-900/10">
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <p className="text-xs font-medium text-slate-500">
            Diagnostic Dashboard
          </p>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Estimated overall band
              </p>
              <p className="mt-1 text-4xl font-bold tracking-tight text-slate-900">
                7.5
              </p>
              <p className="mt-1 text-sm text-emerald-600">
                +0.5 from last attempt
              </p>
            </div>
            <div className="rounded-xl bg-indigo-600 px-3 py-2 text-center text-white">
              <p className="text-[10px] font-medium uppercase tracking-wider opacity-80">
                Target
              </p>
              <p className="text-xl font-bold">8.0</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {modules.map((module) => (
              <div key={module.name}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">
                    {module.name}
                  </span>
                  <span className="font-semibold text-slate-900">
                    {module.score.toFixed(1)}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${module.color}`}
                    style={{ width: `${(module.score / 9) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-dashed border-indigo-200 bg-indigo-50/60 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              AI Insight
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              Focus on Task 2 coherence. Your vocabulary is strong — tighten
              paragraph structure to reach Band 7.5 in Writing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
