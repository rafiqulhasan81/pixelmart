
import type { Metadata } from "next";
import RecommendationExplorer from "@/components/recommendations/RecommendationExplorer";

export const metadata: Metadata = {
  title: "AI Product Recommendations | PixelMart",
  description:
    "Describe what you need and let PixelMart's AI assistant recommend the best digital products from our catalog.",
};

export default function RecommendationsPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-100/70 px-4 py-1.5 text-sm font-semibold text-violet-700">
            ✨ AI-Powered Discovery
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Find the perfect digital product{" "}
            <span className="text-accent">with AI</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Tell our AI assistant what you&apos;re working on — a website, a
            brand, a presentation, or anything else. It searches approved
            PixelMart products and recommends the best matches with reasons
            and direct links.
          </p>
        </div>

        <div className="mt-10">
          <RecommendationExplorer />
        </div>
      </div>
    </main>
  );
}
