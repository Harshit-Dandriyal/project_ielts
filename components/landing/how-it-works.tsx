import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  {
    step: "01",
    title: "Take diagnostic",
    description:
      "Complete a short assessment across all four modules to establish your baseline band.",
  },
  {
    step: "02",
    title: "Practice",
    description:
      "Work through targeted mock tests and drills based on your weakest areas.",
  },
  {
    step: "03",
    title: "Get AI feedback",
    description:
      "Receive detailed, rubric-aligned feedback after every writing and speaking session.",
  },
  {
    step: "04",
    title: "Improve your band",
    description:
      "Track your estimated band over time and close the gap to your target score.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="From unknown to confident in four steps"
          description="A clear path from your first diagnostic to your target band."
        />

        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => (
            <li key={item.step} className="relative">
              {index < steps.length - 1 ? (
                <div
                  className="absolute left-8 top-16 hidden h-px w-[calc(100%-2rem)] bg-gradient-to-r from-indigo-200 to-transparent lg:block"
                  aria-hidden="true"
                />
              ) : null}
              <div className="flex flex-col">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-lg font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
