
import RecommendationExplorer from "@/components/recommendations/RecommendationExplorer";

export default function AIRecommendations() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-gradient-to-b from-violet-50/70 via-background to-background py-16 sm:py-20">
      <div className="pointer-events-none absolute -left-24 top-8 h-64 w-64 rounded-full bg-violet-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-100/70 px-4 py-1.5 text-sm font-semibold text-violet-700">
            ✨ AI-Powered Discovery
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Not sure what you need?{" "}
            <span className="text-accent">Ask AI.</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            Describe your project or goal in your own words. Our AI
            assistant analyzes your query against PixelMart&apos;s catalog
            and recommends the digital products that fit best.
          </p>
        </div>

        <div className="mt-10">
          <RecommendationExplorer />
        </div>
      </div>
    </section>
  );
}
