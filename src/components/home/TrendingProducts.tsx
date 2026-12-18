
import Image from "next/image";
import Link from "next/link";
import { trendingProducts } from "@/data/trendingProducts";

export default function TrendingProducts() {
  return (
    <section className="w-full bg-background py-16 sm:py-20">

      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">
              Popular Right Now
            </p>

            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Trending Products
            </h2>

            <p className="mt-3 max-w-xl text-slate-600">
              Discover digital products that creators and buyers
              are loving right now.
            </p>
          </div>

          <Link
            href="/explore?sort=best-selling"
            className="font-semibold text-primary transition-colors hover:text-accent"
          >
            Explore Trending →
          </Link>

        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {trendingProducts.map((product) => (

            <article
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              {/* Product Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">

                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Trending Badge */}
                <span className="absolute left-3 top-3 rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white">
                  🔥 Trending
                </span>

              </div>

              {/* Product Information */}
              <div className="p-5">

                <div className="mb-3 flex items-center justify-between">

                  <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700">
                    {product.category}
                  </span>

                  <span className="text-sm font-medium text-slate-600">
                    ★ {product.rating}
                  </span>

                </div>

                <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
                  {product.name}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  By {product.creator}
                </p>

                {/* Popularity Metric */}
                <p className="mt-3 text-xs font-medium text-emerald-700">
                  {product.purchaseCount} purchases
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-border pt-4">

                  <p className="text-xl font-bold text-primary">
                    ${product.price}
                  </p>

                  <Link
                    href={`/products/${product.id}`}
                    className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent"
                  >
                    View Details
                  </Link>

                </div>

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}
