import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";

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

async function getCreators(): Promise<Creator[]> {
  const apiUrl = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
  ).replace(/\/+$/, "");

  try {
    const response = await fetch(`${apiUrl}/api/public/creators`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch creators.");
    }

    const data: ApiResponse = await response.json();

    if (!data.success || !Array.isArray(data.creators)) {
      return [];
    }

    return data.creators;
  } catch (error) {
    console.error("Creators Fetch Error:", error);
    return [];
  }
}

async function CreatorsContent() {
  await connection();
  const creators = await getCreators();

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        {/* Page Heading */}
        <div className="mb-10 max-w-3xl">
          <span className="inline-block rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-accent">
            Meet the Creators
          </span>

          <h1 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
            Featured Creators
          </h1>

          <p className="mt-3 leading-7 text-slate-600">
            Discover talented creators sharing quality digital products on
            PixelMart. Open any profile to explore their published work.
          </p>
        </div>

        {creators.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {creators.map((creator) => (
              <article
                key={creator.id}
                className="h-full rounded-2xl border border-border bg-card p-6 text-center transition duration-300 hover:shadow-xl"
              >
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

                <h2 className="text-lg font-bold text-foreground">
                  {creator.name}
                </h2>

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
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-card px-6 py-12 text-center">
            <h2 className="text-xl font-bold text-foreground">
              No Featured Creators Yet
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              Approved creators with published products will appear here when
              available.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

export default function CreatorsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-background px-6 py-20 text-center">
          <p className="text-lg font-medium text-foreground">
            Loading creators...
          </p>
        </main>
      }
    >
      <CreatorsContent />
    </Suspense>
  );
}
