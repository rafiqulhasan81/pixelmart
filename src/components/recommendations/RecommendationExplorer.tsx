
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { API_URL } from "@/lib/api";

type RecommendedProduct = {
  _id: string;
  title: string;
  category: string;
  price: number;
  discountPrice?: number | null;
  effectivePrice?: number;
  imageUrl?: string;
  sellerName?: string;
  shortDescription?: string;
  averageRating?: number;
  reviewCount?: number;
  totalSales?: number;
  reason?: string;
  matchScore?: number;
};

type RecommendationResponse = {
  success: boolean;
  message?: string;
  query?: string;
  summary?: string;
  recommendations?: RecommendedProduct[];
  source?: string;
  notice?: string;
};

type RequestStatus = "idle" | "loading" | "success" | "error";

const REQUEST_TIMEOUT_MS = 45000;

const EXAMPLE_QUERIES = [
  "Modern template for my startup website",
  "Minimalist logo for my design studio",
  "Business presentation for investors",
  "UI kit for a dashboard app",
];

function SparkleIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
      <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
    </svg>
  );
}

function RecommendationSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          className="overflow-hidden rounded-2xl border border-border bg-card"
        >
          <div className="aspect-[16/10] animate-pulse bg-violet-100/70" />

          <div className="space-y-3 p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="h-6 w-24 animate-pulse rounded-full bg-violet-100" />
              <div className="h-6 w-20 animate-pulse rounded-full bg-violet-100" />
            </div>
            <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100" />
            <div className="h-20 w-full animate-pulse rounded-xl bg-violet-50" />
            <div className="flex items-center justify-between border-t border-border pt-4">
              <div className="h-6 w-20 animate-pulse rounded bg-slate-200" />
              <div className="h-9 w-28 animate-pulse rounded-lg bg-violet-100" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function RecommendationExplorer() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<RequestStatus>("idle");
  const [result, setResult] = useState<RecommendationResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [lastQuery, setLastQuery] = useState("");

  const abortRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const runRecommendation = async (rawQuery: string) => {
    const trimmed = rawQuery.trim();

    if (trimmed.length < 2) {
      setErrorMessage(
        "Please describe what you are looking for (at least 2 characters)."
      );
      setStatus("error");
      return;
    }

    // Cancel an in-flight request when the user searches again.
    abortRef.current?.abort();

    const controller = new AbortController();
    abortRef.current = controller;
    const timeoutId = setTimeout(
      () => controller.abort(),
      REQUEST_TIMEOUT_MS
    );

    setQuery(trimmed);
    setLastQuery(trimmed);
    setStatus("loading");
    setErrorMessage("");
    setResult(null);

    try {
      const response = await fetch(`${API_URL}/api/recommendations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: trimmed }),
        signal: controller.signal,
      });

      let data: RecommendationResponse | null = null;

      try {
        data = (await response.json()) as RecommendationResponse;
      } catch {
        data = null;
      }

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message ||
            "We couldn't generate recommendations right now. Please try again."
        );
      }

      setResult(data);
      setStatus("success");
    } catch (error) {
      // A newer search replaced this request; let the new one own the UI.
      if (controller.signal.aborted && abortRef.current !== controller) {
        return;
      }

      let message: string;

      if (error instanceof DOMException && error.name === "AbortError") {
        message =
          "The recommendation request took too long. Please check your connection and try again.";
      } else if (error instanceof TypeError) {
        message =
          "We couldn't reach the recommendation service. Please check your internet connection and try again.";
      } else {
        message =
          error instanceof Error && error.message
            ? error.message
            : "Something went wrong while generating recommendations. Please try again.";
      }

      setErrorMessage(message);
      setStatus("error");
    } finally {
      clearTimeout(timeoutId);

      if (abortRef.current === controller) {
        abortRef.current = null;
      }
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runRecommendation(query);
  };

  const handleExampleClick = (example: string) => {
    setQuery(example);
    runRecommendation(example);
    inputRef.current?.focus();
  };

  const isLoading = status === "loading";
  const recommendations = result?.recommendations ?? [];
  const isAISource = result?.source === "ai";
  const reasonLabel = isAISource ? "Why AI picked this" : "Why this matches";

  return (
    <div>
      {/* Search Form */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-2 shadow-sm transition focus-within:border-primary focus-within:ring-2 focus-within:ring-violet-100"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor="ai-recommendation-query" className="sr-only">
            Describe what you are looking for
          </label>

          <span className="hidden pl-3 text-primary sm:inline-flex">
            <SparkleIcon />
          </span>

          <input
            ref={inputRef}
            id="ai-recommendation-query"
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            maxLength={500}
            placeholder="e.g. I need a modern website template for my startup"
            className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-foreground outline-none placeholder:text-slate-400"
            disabled={isLoading}
            autoComplete="off"
          />

          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? (
              <>
                <span
                  className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                  aria-hidden="true"
                />
                Thinking...
              </>
            ) : (
              <>
                <SparkleIcon className="h-4 w-4" />
                Get Recommendations
              </>
            )}
          </button>
        </div>
      </form>

      {/* Example Queries */}
      <div className="mx-auto mt-4 flex max-w-3xl flex-wrap items-center justify-center gap-2">
        <span className="text-xs font-medium text-slate-500">
          Try asking:
        </span>

        {EXAMPLE_QUERIES.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => handleExampleClick(example)}
            disabled={isLoading}
            className="rounded-full border border-violet-200 bg-violet-50/70 px-3 py-1.5 text-xs font-medium text-violet-700 transition hover:border-violet-300 hover:bg-violet-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {example}
          </button>
        ))}
      </div>

      {/* Results Area */}
      <div className="mx-auto mt-10 max-w-6xl" aria-live="polite">
        {isLoading && (
          <div aria-busy="true">
            <div className="mb-6 flex items-center justify-center gap-3 rounded-2xl border border-violet-100 bg-violet-50/60 px-5 py-4 text-sm font-medium text-violet-700">
              <span
                className="h-5 w-5 animate-spin rounded-full border-2 border-violet-300 border-t-violet-700"
                aria-hidden="true"
              />
              Our AI assistant is analyzing PixelMart&apos;s catalog for
              &ldquo;{lastQuery}&rdquo;...
            </div>

            <RecommendationSkeleton />
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            className="mx-auto max-w-2xl rounded-2xl border border-red-200 bg-red-50 px-6 py-8 text-center"
          >
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-2xl">
              ⚠️
            </div>

            <h2 className="text-lg font-bold text-red-700">
              We couldn&apos;t load recommendations
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-red-600">
              {errorMessage}
            </p>

            {lastQuery && (
              <button
                type="button"
                onClick={() => runRecommendation(lastQuery)}
                className="mt-5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Try Again
              </button>
            )}
          </div>
        )}

        {status === "success" && result && (
          <div>
            {result.notice && (
              <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                <span aria-hidden="true">ℹ️</span>
                <p>{result.notice}</p>
              </div>
            )}

            {recommendations.length > 0 ? (
              <>
                {/* AI Summary */}
                <div className="mb-7 flex flex-col gap-4 rounded-2xl border border-violet-100 bg-gradient-to-r from-violet-50 via-indigo-50/60 to-white p-5 sm:flex-row sm:items-start">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                    <SparkleIcon />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wide text-primary">
                        {isAISource
                          ? "AI Recommendation Summary"
                          : "Recommendation Summary"}
                      </span>

                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          isAISource
                            ? "bg-primary/10 text-primary"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {isAISource ? "AI powered" : "Smart match"}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-foreground">
                      {result.summary}
                    </p>

                    <p className="mt-2 text-xs text-slate-500">
                      Showing {recommendations.length}{" "}
                      {recommendations.length === 1
                        ? "recommendation"
                        : "recommendations"}{" "}
                      for &ldquo;{result.query || lastQuery}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Recommendation Cards */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {recommendations.map((product) => {
                    const regularPrice = Number(product.price) || 0;
                    const effectivePrice =
                      product.effectivePrice ??
                      (product.discountPrice != null &&
                      Number(product.discountPrice) > 0 &&
                      Number(product.discountPrice) < regularPrice
                        ? Number(product.discountPrice)
                        : regularPrice);

                    const hasDiscount =
                      product.discountPrice != null &&
                      Number(product.discountPrice) > 0 &&
                      Number(product.discountPrice) < regularPrice;

                    const rating = Number(product.averageRating) || 0;
                    const reviewCount = Number(product.reviewCount) || 0;
                    const matchScore = Math.max(
                      0,
                      Math.min(100, Number(product.matchScore) || 0)
                    );

                    return (
                      <article
                        key={product._id}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                      >
                        {/* Thumbnail */}
                        <Link
                          href={`/products/${product._id}`}
                          className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-violet-50"
                        >
                          {product.imageUrl ? (
                            <img
                              src={product.imageUrl}
                              alt={product.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <span className="text-5xl" aria-hidden="true">
                              📦
                            </span>
                          )}

                          {matchScore > 0 && (
                            <span className="absolute right-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-bold text-white shadow">
                              {matchScore}% match
                            </span>
                          )}
                        </Link>

                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-accent">
                              {product.category}
                            </span>

                            {hasDiscount && (
                              <span className="rounded-full bg-red-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                                SALE
                              </span>
                            )}
                          </div>

                          <h3 className="mt-3 text-lg font-bold leading-snug text-foreground transition group-hover:text-accent">
                            <Link href={`/products/${product._id}`}>
                              {product.title}
                            </Link>
                          </h3>

                          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
                            {product.shortDescription ||
                              "Discover this digital product on PixelMart."}
                          </p>

                          {/* Why it was recommended */}
                          {product.reason && (
                            <div className="mt-4 rounded-xl border border-violet-100 bg-violet-50/70 p-3">
                              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-primary">
                                <SparkleIcon className="h-3.5 w-3.5" />
                                {reasonLabel}
                              </p>

                              <p className="mt-1.5 text-sm leading-6 text-foreground/80">
                                {product.reason}
                              </p>
                            </div>
                          )}

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
                            <span className="text-slate-500">
                              By{" "}
                              <span className="font-semibold text-foreground">
                                {product.sellerName || "PixelMart Creator"}
                              </span>
                            </span>

                            {reviewCount > 0 ? (
                              <span className="flex items-center gap-1 text-xs">
                                <span className="text-amber-500">★</span>
                                <span className="font-semibold text-foreground">
                                  {rating.toFixed(1)}
                                </span>
                                <span className="text-slate-500">
                                  ({reviewCount})
                                </span>
                              </span>
                            ) : (
                              <span className="text-xs text-slate-500">
                                New arrival
                              </span>
                            )}
                          </div>

                          <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
                            <div>
                              {hasDiscount && (
                                <p className="text-xs text-slate-400 line-through">
                                  ${regularPrice.toFixed(2)}
                                </p>
                              )}

                              <p className="text-lg font-bold text-primary">
                                ${Number(effectivePrice).toFixed(2)}
                              </p>
                            </div>

                            <Link
                              href={`/products/${product._id}`}
                              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent"
                            >
                              View Details →
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </>
            ) : (
              /* Empty Recommendations */
              <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-card px-6 py-12 text-center">
                <div className="mb-4 text-5xl" aria-hidden="true">
                  🔍
                </div>

                <h2 className="text-xl font-bold text-foreground">
                  No matching products found
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                  {result.summary ||
                    "We couldn't find a product matching your request. Try describing your goal with different keywords."}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => inputRef.current?.focus()}
                    className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent"
                  >
                    Try Another Search
                  </button>

                  <Link
                    href="/explore"
                    className="rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
                  >
                    Explore All Products
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}

        {status === "idle" && (
          <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-3">
            {[
              {
                icon: "💬",
                title: "Describe your goal",
                text: "Tell the AI what you want to build or achieve in plain language.",
              },
              {
                icon: "✨",
                title: "AI finds the fit",
                text: "Your query is matched against approved products in the PixelMart catalog.",
              },
              {
                icon: "🚀",
                title: "Pick with confidence",
                text: "See a match score, a short reason, and a direct link to each product.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-5 text-center shadow-sm sm:text-left"
              >
                <div className="mb-2 text-2xl" aria-hidden="true">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-500">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
