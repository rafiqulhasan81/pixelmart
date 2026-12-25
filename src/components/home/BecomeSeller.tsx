
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

export default function BecomeSeller() {
  return (
    <section className="w-full bg-background px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal hover>
          <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-white md:px-16">
            {/* Decorative Background */}
            <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet-500/30 blur-3xl" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-indigo-400/30 blur-3xl" />

            {/* Content */}
            <div className="relative z-10 mx-auto max-w-3xl">
              <span className="mb-5 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium">
                For Digital Creators
              </span>

              <h2 className="text-3xl font-bold leading-tight md:text-5xl">
                Turn Your Creativity Into Income
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-indigo-100 md:text-base">
                Have digital products worth sharing? Join PixelMart,
                showcase your creativity, connect with buyers, and
                grow your digital business.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                <Link
                  href="/become-a-seller"
                  className="rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-primary transition duration-300 hover:scale-105 hover:bg-violet-100"
                >
                  Become a Seller →
                </Link>

                <Link
                  href="/explore"
                  className="rounded-xl border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition duration-300 hover:scale-105 hover:bg-white/10"
                >
                  Explore Marketplace
                </Link>
              </div>

              <p className="mt-6 text-xs text-indigo-200">
                Your skills. Your products. Your opportunity.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
