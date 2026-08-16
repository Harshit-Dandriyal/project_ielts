import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

const plans = [
  {
    name: "Practice plan",
    price: "₹500",
    period: "/month",
    description: "Unlimited module practice and band tracking for self-starters.",
    features: [
      "All four module practice",
      "Band estimate dashboard",
      "Progress history",
      "Weekly study reminders",
    ],
    highlighted: false,
    cta: "Start practicing",
  },
  {
    name: "Complete course",
    price: "₹5,000",
    period: " one-time",
    description: "Structured curriculum with mock tests and AI feedback included.",
    features: [
      "Everything in Practice",
      "Full structured course",
      "6 full mock tests",
      "AI writing & speaking feedback",
      "Personalized study plan",
    ],
    highlighted: true,
    cta: "Get the course",
  },
  {
    name: "Premium handholding",
    price: "₹10,000",
    period: " one-time",
    description: "Expert guidance and priority support for your target band.",
    features: [
      "Everything in Complete",
      "1-on-1 mentor sessions",
      "Essay review by experts",
      "Speaking mock with coach",
      "Test-day strategy call",
    ],
    highlighted: false,
    cta: "Talk to us",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Courses & pricing"
          title="Choose the plan that fits your goal"
          description="Start free, upgrade when you're ready. All plans include your diagnostic baseline."
        />

        <div
          id="courses"
          className="mt-14 grid gap-6 lg:grid-cols-3"
        >
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-6 sm:p-8 ${
                plan.highlighted
                  ? "border-indigo-600 bg-white shadow-xl shadow-indigo-600/10 ring-1 ring-indigo-600"
                  : "border-slate-200 bg-white shadow-sm"
              }`}
            >
              {plan.highlighted ? (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              ) : null}

              <h3 className="text-lg font-semibold text-slate-900">
                {plan.name}
              </h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight text-slate-900">
                  {plan.price}
                </span>
                <span className="text-sm text-slate-500">{plan.period}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {plan.description}
              </p>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                href="#diagnostic"
                variant={plan.highlighted ? "primary" : "secondary"}
                className="mt-8 w-full"
              >
                {plan.cta}
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
