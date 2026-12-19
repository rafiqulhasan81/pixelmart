
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    const query = searchQuery.trim();

    if (!query) {
      return;
    }

    router.push(`/explore?search=${encodeURIComponent(query)}`);
  };

  return (
    <section className="relative w-full overflow-hidden">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-violet-200/30 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl" />

      {/* Main Container */}
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:py-24">

        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 lg:gap-16">

          {/* Left Content */}
          <div className="flex flex-col items-start gap-6">

            {/* Badge */}
            <div className="rounded-full border border-accent/20 bg-accent/5 px-4 py-2">
              <p className="text-sm font-medium text-accent">
                ✦ The Marketplace for Creators
              </p>
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Create Something{" "}
              <span className="text-accent">Amazing.</span>
            </h1>

            {/* Description */}
            <p className="max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Discover premium digital assets, creative templates,
              UI kits and tools to bring your ideas to life.
            </p>

            {/* Search Bar */}
            <form
              onSubmit={(event) => {
                event.preventDefault();
                handleSearch();
              }}
              className="flex w-full max-w-xl items-center gap-3 rounded-xl border border-border bg-card p-2 shadow-sm"
            >
              <span className="pl-2 text-slate-400">⌕</span>

              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search digital products..."
                className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-foreground outline-none placeholder:text-slate-400"
              />

              <button
                type="submit"
                className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent"
              >
                Search
              </button>
            </form>

            {/* Explore Button */}
            <a
              href="/explore"
              className="rounded-lg bg-primary px-7 py-3.5 font-semibold text-white transition-colors hover:bg-accent"
            >
              Explore Products →
            </a>

          </div>

          {/* Right Content - Product Showcase */}
          <div className="relative">

            {/* Main Product Card */}
            <div className="overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-xl">

              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-foreground">
                  Featured Product
                </span>

                <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700">
                  UI Kit
                </span>
              </div>

              {/* Product Preview */}
              <div className="mt-4 flex aspect-[4/3] items-center justify-center rounded-xl bg-gradient-to-br from-indigo-100 via-violet-100 to-purple-200 p-6">

                <div className="w-full rounded-xl bg-white p-4 shadow-lg">

                  <div className="mb-4 flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-violet-500" />
                    <div className="h-3 w-3 rounded-full bg-indigo-400" />
                    <div className="h-3 w-3 rounded-full bg-slate-300" />
                  </div>

                  <div className="grid grid-cols-3 gap-3">

                    <div className="col-span-2 space-y-3">
                      <div className="h-5 w-3/4 rounded bg-indigo-100" />
                      <div className="h-20 rounded-lg bg-violet-100" />
                      <div className="h-3 w-full rounded bg-slate-100" />
                      <div className="h-3 w-2/3 rounded bg-slate-100" />
                    </div>

                    <div className="rounded-lg bg-indigo-50" />

                  </div>

                </div>

              </div>

              {/* Product Information */}
              <div className="mt-4 flex items-center justify-between">

                <div>
                  <h3 className="font-semibold text-foreground">
                    Modern Dashboard UI Kit
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Premium digital design asset
                  </p>
                </div>

                <span className="font-bold text-primary">$29</span>

              </div>

            </div>

            {/* Product Categories */}
            <div className="mt-5 grid grid-cols-2 gap-4">

              {/* Graphics Card */}
              <div className="rounded-xl border border-border bg-card p-4 shadow-sm">

                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-violet-100 text-xl">
                  🎨
                </div>

                <h3 className="font-semibold text-foreground">
                  Graphics
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Creative design assets
                </p>

              </div>

              {/* Templates Card */}
              <div className="rounded-xl border border-border bg-card p-4 shadow-sm">

                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100 text-xl">
                  💻
                </div>

                <h3 className="font-semibold text-foreground">
                  Templates
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Ready-to-use designs
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
