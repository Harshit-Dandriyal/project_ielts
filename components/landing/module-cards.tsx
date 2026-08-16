import { SectionHeading } from "@/components/ui/section-heading";

const modules = [
  {
    name: "Reading",
    description:
      "Academic and general passages with timed sections, question-type drills, and accuracy tracking.",
    accent: "from-indigo-500 to-indigo-600",
    icon: "📖",
  },
  {
    name: "Listening",
    description:
      "Authentic audio scenarios, note-completion practice, and section-by-section band breakdowns.",
    accent: "from-violet-500 to-violet-600",
    icon: "🎧",
  },
  {
    name: "Writing",
    description:
      "Task 1 and Task 2 prompts with rubric-based AI feedback on structure, grammar, and coherence.",
    accent: "from-sky-500 to-sky-600",
    icon: "✍️",
  },
  {
    name: "Speaking",
    description:
      "Cue-card simulations, fluency scoring, and pronunciation insights you can act on immediately.",
    accent: "from-emerald-500 to-emerald-600",
    icon: "🎤",
  },
];

export function ModuleCards() {
  return (
    <section id="practice" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="All four modules"
          title="Practice every skill that counts"
          description="Each module is designed to feel like the real test — with the feedback you wish you had after every attempt."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {modules.map((module) => (
            <article
              key={module.name}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/5"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${module.accent}`}
                aria-hidden="true"
              />
              <div className="flex items-start gap-4">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-2xl"
                  aria-hidden="true"
                >
                  {module.icon}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    {module.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {module.description}
                  </p>
                  <p className="mt-4 text-sm font-medium text-indigo-600 transition-colors group-hover:text-indigo-700">
                    Start practicing →
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
