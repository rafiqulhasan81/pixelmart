
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import Image from "next/image";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const showcaseVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1,
      delay: 0.3,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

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
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start gap-6"
          >

            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="rounded-full border border-accent/20 bg-accent/5 px-4 py-2"
            >
              <p className="text-sm font-medium text-accent">
                ✦ The Marketplace for Creators
              </p>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Create Something{" "}
              <span className="text-accent">Amazing.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="max-w-xl text-base leading-8 text-slate-600 sm:text-lg"
            >
              Discover premium digital assets, creative templates,
              UI kits and tools to bring your ideas to life.
            </motion.p>

            {/* Search Bar */}
            <motion.form
              variants={itemVariants}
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

              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent"
              >
                Search
              </motion.button>
            </motion.form>

            {/* Explore / AI Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3"
            >
              <motion.a
                href="/explore"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-lg bg-primary px-7 py-3.5 font-semibold text-white transition-colors hover:bg-accent"
              >
                Explore Products →
              </motion.a>

              <motion.a
                href="/recommendations"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-lg border border-primary/30 bg-card px-7 py-3.5 font-semibold text-primary transition-colors hover:border-primary hover:bg-violet-50"
              >
                ✨ Try AI Recommendations
              </motion.a>
            </motion.div>

          </motion.div>

          {/* Right Content - Product Showcase */}
          <motion.div
            variants={showcaseVariants}
            initial="hidden"
            animate="visible"
            className="relative"
          >

            {/* Main Product Card */}
            <motion.div
              whileHover={{
                y: -6,
                transition: { duration: 0.3 },
              }}
              className="overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-xl"
            >

              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-foreground">
                  Featured Product
                </span>

                <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700">
                  UI Kit
                </span>
              </div>

              {/* Product Preview Image */}
              <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src="/hero-showcase.jpg"
                  alt="PixelMart Digital Marketplace Showcase"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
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

            </motion.div>

            {/* Product Categories */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="mt-5 grid grid-cols-2 gap-4"
            >

              {/* Graphics Card */}
              <motion.a
                href="/explore?category=Graphics"
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group rounded-xl border border-border bg-card p-4 shadow-sm transition-all duration-300 hover:border-violet-300 hover:shadow-lg"
              >

                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-violet-100 text-xl transition-transform duration-300 group-hover:scale-110">
                  🎨
                </div>

                <h3 className="font-semibold text-foreground transition-colors group-hover:text-violet-600">
                  Graphics & Design
                </h3>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Logos, illustrations, icons and creative assets.
                </p>

                <span className="mt-3 inline-block text-xs font-semibold text-violet-600">
                  Explore Graphics →
                </span>

              </motion.a>

              {/* Templates Card */}
              <motion.a
                href="/explore?category=Templates"
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group rounded-xl border border-border bg-card p-4 shadow-sm transition-all duration-300 hover:border-indigo-300 hover:shadow-lg"
              >

                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100 text-xl transition-transform duration-300 group-hover:scale-110">
                  💻
                </div>

                <h3 className="font-semibold text-foreground transition-colors group-hover:text-indigo-600">
                  Website Templates
                </h3>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Ready-to-use website templates and UI kits.
                </p>

                <span className="mt-3 inline-block text-xs font-semibold text-indigo-600">
                  Explore Templates →
                </span>

              </motion.a>

            </motion.div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}
