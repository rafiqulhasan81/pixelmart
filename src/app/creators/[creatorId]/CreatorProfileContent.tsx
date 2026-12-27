import Image from "next/image";
import Link from "next/link";

type CreatorProduct = {
  _id: string;
  title: string;
  description?: string;
  shortDescription?: string;
  price: number;
  discountPrice?: number | null;
  category: string;
  imageUrl?: string;
  sellerId: string;
  sellerName: string;
  averageRating?: number;
  reviewCount?: number;
  totalSales?: number;
  createdAt?: string | null;
};

type CreatorProfile = {
  id: string;
  name: string;
  avatar?: string;
  memberSince?: string | null;
  publishedProducts: number;
  rating: number;
  totalReviews: number;
  totalSales: number;
  products: CreatorProduct[];
};

type CreatorProfilePageProps = {
  params: Promise<{
    creatorId: string;
  }>;
};

type ApiResponse = {
  success: boolean;
  message?: string;
  creator?: CreatorProfile;
};

async function getCreatorProfile(creatorId: string): Promise<{
  creator: CreatorProfile | null;
  errorMessage: string;
}> {
  const apiUrl = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
  ).replace(/\/+$/, "");

  try {
    const response = await fetch(
      `${apiUrl}/api/public/creators/${encodeURIComponent(creatorId)}`,
      {
        cache: "no-store",
      },
    );

    let data: ApiResponse | null = null;

    try {
      data = await response.json();
    } catch {
      data = null;
    }

    if (!response.ok || !data?.success || !data.creator) {
      return {
        creator: null,
        errorMessage:
          data?.message || "Creator not found. Please check the profile link.",
      };
    }

    return {
      creator: data.creator,
      errorMessage: "",
    };
  } catch (error) {
    console.error("Creator Profile Fetch Error:", error);

    return {
      creator: null,
      errorMessage: "Unable to connect to the server. Please try again later.",
    };
  }
}

async function CreatorProfileContent({ params }: CreatorProfilePageProps) {
  const { creatorId } = await params;
  const { creator, errorMessage } = await getCreatorProfile(creatorId);

  if (!creator) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-6">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-10 text-center shadow-sm">
          <div className="mb-4 text-5xl">👤</div>

          <h1 className="text-2xl font-bold text-foreground">
            Creator Not Found
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            {errorMessage}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/creators"
              className="inline-block rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent"
            >
              Browse Creators
            </Link>

            <Link
              href="/"
              className="inline-block rounded-lg border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-muted"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const products = Array.isArray(creator.products) ? creator.products : [];

  const memberSinceDate = creator.memberSince
    ? new Date(creator.memberSince)
    : null;

  const memberSince =
    memberSinceDate && !Number.isNaN(memberSinceDate.getTime())
      ? memberSinceDate.toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        })
      : null;

  const stats = [
    {
      label: "Published Products",
      value: String(creator.publishedProducts),
    },
    {
      label: "Average Rating",
      value:
        creator.rating > 0 ? `${creator.rating.toFixed(1)} ★` : "No Rating",
    },
    {
      label: "Total Reviews",
      value: String(creator.totalReviews),
    },
    {
      label: "Total Sales",
      value: String(creator.totalSales),
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-14">
        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="transition hover:text-primary">
            Home
          </Link>

          <span>/</span>

          <Link href="/creators" className="transition hover:text-primary">
            Creators
          </Link>

          <span>/</span>

          <span className="font-medium text-foreground">{creator.name}</span>
        </div>

        {/* Creator Profile Header */}
        <section className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="h-28 bg-gradient-to-r from-primary via-indigo-700 to-accent" />

          <div className="px-6 pb-8 sm:px-10">
            <div className="-mt-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
                <div className="relative flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-card bg-violet-100 text-4xl font-bold text-violet-700 shadow-lg">
                  {creator.avatar ? (
                    <Image
                      src={creator.avatar}
                      alt={creator.name}
                      fill
                      unoptimized
                      sizes="112px"
                      className="object-cover"
                    />
                  ) : (
                    <span>{creator.name.charAt(0).toUpperCase()}</span>
                  )}
                </div>

                <div className="pb-1">
                  <span className="inline-flex rounded-full bg-violet-100 px-4 py-1.5 text-xs font-semibold text-accent">
                    PixelMart Creator
                  </span>

                  <h1 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
                    {creator.name}
                  </h1>

                  {memberSince && (
                    <p className="mt-2 text-sm text-slate-500">
                      Member since {memberSince}
                    </p>
                  )}
                </div>
              </div>

              <Link
                href="/explore"
                className="inline-block self-start rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary sm:self-auto"
              >
                Explore Products
              </Link>
            </div>

            {/* Creator Stats */}
            <div className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-background px-5 py-4"
                >
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    {stat.label}
                  </p>

                  <p className="mt-2 text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Creator Products */}
        <section className="mt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-accent">
                Creator Portfolio
              </p>

              <h2 className="mt-1 text-2xl font-bold text-foreground sm:text-3xl">
                Products by {creator.name}
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                Browse approved digital products created and shared by this
                creator.
              </p>
            </div>

            <span className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-slate-600">
              {creator.publishedProducts} published product
              {creator.publishedProducts === 1 ? "" : "s"}
            </span>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => {
                const regularPrice = Number(product.price) || 0;
                const discountPrice =
                  product.discountPrice == null
                    ? null
                    : Number(product.discountPrice);

                const hasDiscount =
                  discountPrice !== null &&
                  Number.isFinite(discountPrice) &&
                  discountPrice > 0 &&
                  discountPrice < regularPrice;

                const finalPrice =
                  hasDiscount && discountPrice !== null
                    ? discountPrice
                    : regularPrice;

                const rating = Number(product.averageRating) || 0;
                const reviewCount = Number(product.reviewCount) || 0;

                const description =
                  product.shortDescription ||
                  product.description ||
                  "Discover this digital product and explore its features.";

                return (
                  <article
                    key={product._id}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <Link
                      href={`/products/${product._id}`}
                      className="relative flex aspect-[3/2] items-center justify-center overflow-hidden bg-violet-50"
                    >
                      {product.imageUrl ? (
                        <Image
                          src={product.imageUrl}
                          alt={product.title}
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-violet-400">
                          <span className="text-5xl">📦</span>
                          <span className="text-sm font-medium">
                            No Product Image
                          </span>
                        </div>
                      )}

                      {hasDiscount && (
                        <span className="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white shadow">
                          SALE
                        </span>
                      )}
                    </Link>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-accent">
                          {product.category}
                        </span>

                        <span className="text-xs text-green-600">Approved</span>
                      </div>

                      <h3 className="mt-4 font-bold text-foreground transition group-hover:text-accent">
                        <Link href={`/products/${product._id}`}>
                          {product.title}
                        </Link>
                      </h3>

                      <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">
                        {description}
                      </p>

                      <div className="mt-3 flex items-center gap-2">
                        {reviewCount > 0 ? (
                          <>
                            <span className="text-amber-500">
                              {"★".repeat(
                                Math.max(0, Math.min(5, Math.round(rating))),
                              )}
                            </span>

                            <span className="text-xs font-semibold text-foreground">
                              {rating.toFixed(1)}
                            </span>

                            <span className="text-xs text-slate-500">
                              ({reviewCount} reviews)
                            </span>
                          </>
                        ) : (
                          <span className="text-xs text-slate-500">
                            No reviews yet
                          </span>
                        )}
                      </div>

                      <div className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-4">
                        <div>
                          {hasDiscount && (
                            <p className="text-sm text-slate-400 line-through">
                              ${regularPrice.toFixed(2)}
                            </p>
                          )}

                          <p className="text-lg font-bold text-primary">
                            ${finalPrice.toFixed(2)}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            Digital Product
                          </p>
                        </div>

                        <Link
                          href={`/products/${product._id}`}
                          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-card px-6 py-16 text-center">
              <div className="mb-4 text-5xl">📦</div>

              <h3 className="text-xl font-bold text-foreground">
                No Published Products Yet
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                {creator.name} has not published any approved products yet.
                Check back soon or explore other products on PixelMart.
              </p>

              <Link
                href="/explore"
                className="mt-6 inline-block rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent"
              >
                Explore Products
              </Link>
            </div>
          )}
        </section>

        {/* More Creators CTA */}
        <section className="mt-14 rounded-2xl border border-border bg-card px-6 py-10 text-center shadow-sm">
          <h2 className="text-2xl font-bold text-foreground">
            Discover More Creators
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500">
            Meet other talented creators sharing digital products on PixelMart.
          </p>

          <Link
            href="/creators"
            className="mt-6 inline-block rounded-xl bg-primary px-8 py-3 font-semibold text-white transition hover:bg-accent"
          >
            Browse Creators
          </Link>
        </section>
      </div>
    </main>
  );
}

export default CreatorProfileContent;
