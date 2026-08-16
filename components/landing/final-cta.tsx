import { Button } from "@/components/ui/button";

export function FinalCTA() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-indigo-600 px-6 py-16 text-center sm:px-12 sm:py-20">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.15),_transparent_50%)]"
            aria-hidden="true"
          />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to know your band — and beat it?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-100">
              Join thousands of learners using IELTS Master to practice smarter,
              get better feedback, and walk into test day with confidence.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                href="#diagnostic"
                variant="secondary"
                size="lg"
                className="min-w-[200px] ring-0"
              >
                Take Free Diagnostic
              </Button>
              <Button
                href="#pricing"
                variant="outline"
                size="lg"
                className="min-w-[200px] border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                View pricing
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
