
import Image from "next/image";
import Link from "next/link";
import { featuredCreators } from "@/data/featuredCreators";

export default function FeaturedCreators() {
  return (
    <section className="w-full bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-accent">
            Meet the Creators
          </span>

          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            Discover Talented Creators
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Explore talented creators who share quality digital products
            and help bring your ideas to life.
          </p>
        </div>

        {/* Creator Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCreators.map((creator) => (
            <div
              key={creator.id}
              className="rounded-2xl border border-border bg-card p-6 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative mx-auto mb-5 h-24 w-24 overflow-hidden rounded-full border-4 border-violet-100">
                <Image
                  src={creator.avatar}
                  alt={creator.name}
                  fill
                  unoptimized
                  sizes="96px"
                  className="object-cover"
                />
              </div>

              <h3 className="text-lg font-bold text-foreground">
                {creator.name}
              </h3>

              <p className="mt-1 text-sm text-accent">
                @{creator.username}
              </p>

              <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">
                {creator.bio}
              </p>

              <div className="mt-5 flex items-center justify-center gap-4 border-t border-border pt-4">
                <div>
                  <p className="text-lg font-bold text-foreground">
                    {creator.publishedProducts}
                  </p>
                  <p className="text-xs text-slate-500">Products</p>
                </div>

                <div className="h-8 w-px bg-border" />

                <div>
                  <p className="text-lg font-bold text-foreground">
                    {creator.rating.toFixed(1)} ★
                  </p>
                  <p className="text-xs text-slate-500">Rating</p>
                </div>
              </div>

              <Link
                href={`/creators/${creator.id}`}
                className="mt-5 inline-block rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent"
              >
                View Profile
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
