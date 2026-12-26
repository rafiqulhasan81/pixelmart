
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import ScrollReveal from "./ScrollReveal";

type Creator = {
  id: string;
  name: string;
  avatar: string;
  publishedProducts: number;
  rating: number;
};

type ApiResponse = {
  success: boolean;
  creators: Creator[];
};

async function getFeaturedCreators(): Promise<Creator[]> {
  await connection();

  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  try {
    const response = await fetch(
      `${apiUrl.replace(/\/$/, "")}/api/public/creators`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch featured creators.");
    }

    const data: ApiResponse = await response.json();

    if (!data.success || !Array.isArray(data.creators)) {
      return [];
    }

    return data.creators;
  } catch (error) {
    console.error("Featured Creators Fetch Error:", error);
    return [];
  }
}

export default async function FeaturedCreators() {
  const featuredCreators = await getFeaturedCreators();

  return (
    <section className="w-full bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <ScrollReveal className="mb-12 text-center">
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
        </ScrollReveal>

        {/* Creator Cards */}
        {featuredCreators.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCreators.map((creator, index) => (
              <ScrollReveal
                key={creator.id}
                delay={index * 0.2}
                hover
              >
                <div className="h-full rounded-2xl border border-border bg-card p-6 text-center transition duration-300 hover:shadow-xl">
                  {/* Creator Avatar */}
                  <div className="relative mx-auto mb-5 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-violet-100 bg-violet-100">
                    {creator.avatar ? (
                      <Image
                        src={creator.avatar}
                        alt={creator.name}
                        fill
                        unoptimized
                        sizes="96px"
                        className="object-cover"
                      />
                    ) : (
                      <span className="text-3xl font-bold text-violet-700">
                        {creator.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-foreground">
                    {creator.name}
                  </h3>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">
                    PixelMart Creator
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
                        {creator.rating > 0
                          ? `${creator.rating.toFixed(1)} ★`
                          : "No Rating"}
                      </p>
                      <p className="text-xs text-slate-500">Rating</p>
                    </div>
                  </div>

                  <Link
                    href={`/creators/${creator.id}`}
                    className="mt-5 inline-block rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-105 hover:bg-accent"
                  >
                    View Profile
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-card px-6 py-12 text-center">
            <h3 className="text-xl font-bold text-foreground">
              No Featured Creators Yet
            </h3>
            <p className="mt-3 text-sm text-slate-500">
              Approved creators will appear here when available.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
