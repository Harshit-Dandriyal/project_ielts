import { Button } from "@/components/ui/button";
import { HeroDashboardPreview } from "@/components/landing/hero-dashboard-preview";

export function Hero() {
  return (
    <section
      id="diagnostic"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100/40 via-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <p className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700 ring-1 ring-indigo-100">
              Know your band. Improve with precision.
            </p>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Master your IELTS band with data-driven practice
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Take a free diagnostic, practice all four modules with realistic
              tests, and get AI-powered feedback that tells you exactly how to
              raise your score.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="#diagnostic" size="lg">
                Take Free Diagnostic
              </Button>
              <Button href="#practice" variant="secondary" size="lg">
                Explore Practice
              </Button>
            </div>
            <p className="mt-6 text-sm text-slate-500">
              No credit card required · Results in under 30 minutes
            </p>
          </div>

          <HeroDashboardPreview />
        </div>
      </div>
    </section>
  );
}
