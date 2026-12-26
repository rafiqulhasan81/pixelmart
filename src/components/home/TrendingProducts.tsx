
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import ScrollReveal from "./ScrollReveal";

type Product = {
  _id: string;
  title: string;
  price: number;
  category: string;
  imageUrl?: string;
  sellerName?: string;
};

type ApiResponse = {
  success: boolean;
  products: Product[];
};

async function getTrendingProducts(): Promise<Product[]> {
  await connection();

  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  try {
    const response = await fetch(
      `${apiUrl.replace(/\/$/, "")}/api/public/products?sort=best-selling&page=1&limit=4`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch trending products.");
    }

    const data: ApiResponse = await response.json();

    if (!data.success || !Array.isArray(data.products)) {
      return [];
    }

    return data.products.slice(0, 4);
  } catch (error) {
    console.error("Trending Products Fetch Error:", error);
    return [];
  }
}

export default async function TrendingProducts() {
  const trendingProducts = await getTrendingProducts();

  return (
    <section className="w-full bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <ScrollReveal className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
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
        </ScrollReveal>

        {/* Product Grid */}
        {trendingProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trendingProducts.map((product, index) => (
              <ScrollReveal
                key={product._id}
                delay={index * 0.2}
                hover
              >
                <article className="group h-full overflow-hidden rounded-2xl border border-border bg-card transition-shadow duration-300 hover:shadow-xl">

                  {/* Product Image */}
                  <Link
                    href={`/products/${product._id}`}
                    className="relative block aspect-[4/3] overflow-hidden bg-slate-100"
                  >
                    {product.imageUrl ? (
                      <Image
                        src={product.imageUrl}
                        alt={product.title}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-5xl text-violet-400">
                        📦
                      </div>
                    )}

                    <span className="absolute left-3 top-3 rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white">
                      🔥 Trending
                    </span>
                  </Link>

                  {/* Product Information */}
                  <div className="p-5">
                    <div className="mb-3">
                      <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700">
                        {product.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
                      {product.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      By {product.sellerName || "Unknown Seller"}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                      <p className="text-xl font-bold text-primary">
                        ${Number(product.price).toFixed(2)}
                      </p>

                      <Link
                        href={`/products/${product._id}`}
                        className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-accent"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-card px-6 py-12 text-center">
            <h3 className="text-xl font-bold text-foreground">
              No Trending Products Yet
            </h3>

            <p className="mt-3 text-sm text-slate-500">
              Products will appear here when approved.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
