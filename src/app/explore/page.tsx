
import Link from "next/link";
import { Suspense } from "react";

import ProductSearch from "@/components/explore/ProductSearch";
import ProductFilters from "@/components/explore/ProductFilters";
import PriceFilter from "@/components/explore/PriceFilter";
import ProductSort from "@/components/explore/ProductSort";

type ExplorePageProps = {
  searchParams: Promise<{
    search?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
    page?: string;
  }>;
};

type Product = {
  _id: string;
  title: string;
  description?: string;
  shortDescription?: string;
  fullDescription?: string;
  price: number;
  discountPrice?: number | null;
  category: string;
  imageUrl?: string;
  previewImages?: string[];
  sellerName?: string;
  createdAt: string;
  averageRating?: number;
  reviewCount?: number;
  totalSales?: number;
  features?: string[];
};

type Pagination = {
  currentPage: number;
  limit: number;
  totalProducts: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

type ApiResponse = {
  success: boolean;
  products: Product[];
  pagination: Pagination;
};

const emptyPagination: Pagination = {
  currentPage: 1,
  limit: 12,
  totalProducts: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

async function ExploreContent({
  searchParams,
}: ExplorePageProps) {
  const {
    search = "",
    category = "",
    minPrice = "",
    maxPrice = "",
    sort = "popular",
    page = "1",
  } = await searchParams;

  const params = new URLSearchParams();

  if (search) params.set("search", search);
  if (category) params.set("category", category);
  if (minPrice) params.set("minPrice", minPrice);
  if (maxPrice) params.set("maxPrice", maxPrice);

  params.set("sort", sort);
  params.set("page", page);
  params.set("limit", "12");

  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  let products: Product[] = [];
  let pagination = emptyPagination;
  let apiError = false;

  try {
    const response = await fetch(
      `${apiUrl.replace(/\/$/, "")}/api/public/products?${params.toString()}`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch products.");
    }

    const data: ApiResponse = await response.json();

    if (data.success) {
      products = Array.isArray(data.products) ? data.products : [];
      pagination = data.pagination || emptyPagination;
    } else {
      apiError = true;
    }
  } catch (error) {
    console.error("Explore Products Fetch Error:", error);
    apiError = true;
  }

  // Preserve current query parameters for pagination
  const currentParams = new URLSearchParams();

  if (search) currentParams.set("search", search);
  if (category) currentParams.set("category", category);
  if (minPrice) currentParams.set("minPrice", minPrice);
  if (maxPrice) currentParams.set("maxPrice", maxPrice);
  if (sort) currentParams.set("sort", sort);

  const getPageUrl = (pageNumber: number) => {
    const params = new URLSearchParams(currentParams.toString());
    params.set("page", String(pageNumber));

    return `/explore?${params.toString()}`;
  };

  const currentPage = pagination.currentPage;
  const totalProducts = pagination.totalProducts;

  const firstProduct =
    totalProducts === 0
      ? 0
      : (currentPage - 1) * pagination.limit + 1;

  const lastProduct = Math.min(
    currentPage * pagination.limit,
    totalProducts
  );

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* Page Heading */}
        <div className="mb-10">
          <span className="text-sm font-semibold text-accent">
            Discover Your Next Favorite
          </span>

          <h1 className="mt-3 text-3xl font-bold text-foreground md:text-4xl">
            Explore Digital Products
          </h1>

          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Browse premium templates, graphics, UI kits and digital
            resources created by talented creators.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Filter Sidebar */}
          <aside className="h-fit rounded-2xl border border-border bg-card p-6">
            <h2 className="text-lg font-bold text-foreground">
              Filters
            </h2>

            <div className="mt-7">
              <h3 className="mb-4 font-semibold text-foreground">
                Categories
              </h3>

              <ProductFilters
                initialSearch={search}
                initialCategory={category}
              />
            </div>

            <div className="mt-7 border-t border-border pt-6">
              <h3 className="mb-4 font-semibold text-foreground">
                Price Range
              </h3>

              <PriceFilter
                initialSearch={search}
                initialCategory={category}
                initialMinPrice={minPrice}
                initialMaxPrice={maxPrice}
              />
            </div>
          </aside>

          {/* Product Content */}
          <div className="lg:col-span-3">
            {/* Search and Sorting */}
            <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <ProductSearch initialSearch={search} />

              <ProductSort
                initialSearch={search}
                initialCategory={category}
                initialMinPrice={minPrice}
                initialMaxPrice={maxPrice}
                initialRating=""
                initialFileType=""
                initialSort={sort}
              />
            </div>

            {/* Results Information */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-slate-600">
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {firstProduct}-{lastProduct}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-foreground">
                  {totalProducts}
                </span>{" "}
                products
              </p>

              <span className="text-xs text-slate-500">
                Approved Products
              </span>
            </div>

            {/* API Error */}
            {apiError ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center">
                <h2 className="text-xl font-bold text-red-700">
                  Unable to Load Products
                </h2>

                <p className="mt-3 text-sm text-red-600">
                  Something went wrong while connecting to the server.
                  Please try again later.
                </p>
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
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

                  const rating = Number(product.averageRating) || 0;
                  const reviewCount = Number(product.reviewCount) || 0;

                  const productDescription =
                    product.shortDescription ||
                    product.description ||
                    "Discover this digital product and explore its features.";

                  return (
                    <article
                      key={product._id}
                      className="group overflow-hidden rounded-2xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      {/* Product Thumbnail */}
                      <Link
                        href={`/products/${product._id}`}
                        className="relative flex aspect-[3/2] items-center justify-center overflow-hidden bg-violet-50"
                      >
                        {product.imageUrl ? (
                          <img
                            src={product.imageUrl}
                            alt={product.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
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

                      <div className="p-5">
                        {/* Category and Status */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-accent">
                            {product.category}
                          </span>

                          <span className="text-xs text-green-600">
                            Approved
                          </span>
                        </div>

                        {/* Product Title */}
                        <h2 className="mt-4 font-bold text-foreground transition group-hover:text-accent">
                          <Link href={`/products/${product._id}`}>
                            {product.title}
                          </Link>
                        </h2>

                        {/* Short Description */}
                        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">
                          {productDescription}
                        </p>

                        {/* Seller */}
                        <p className="mt-3 text-sm text-slate-500">
                          By{" "}
                          <span className="font-semibold text-foreground">
                            {product.sellerName || "Unknown Seller"}
                          </span>
                        </p>

                        {/* Rating */}
                        <div className="mt-3 flex items-center gap-2">
                          {reviewCount > 0 ? (
                            <>
                              <span className="text-amber-500">
                                {"★".repeat(
                                  Math.max(
                                    0,
                                    Math.min(5, Math.round(rating))
                                  )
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

                        {/* Price and Details */}
                        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
                          <div>
                            {hasDiscount && (
                              <p className="text-sm text-slate-400 line-through">
                                ${regularPrice.toFixed(2)}
                              </p>
                            )}

                            <p className="text-lg font-bold text-primary">
                              $
                              {(hasDiscount
                                ? discountPrice
                                : regularPrice
                              ).toFixed(2)}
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
                <div className="mb-4 text-5xl">🔍</div>

                <h2 className="text-xl font-bold text-foreground">
                  No Products Found
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                  We couldn't find any approved products matching your
                  search or filters.
                </p>

                <Link
                  href="/explore"
                  className="mt-6 inline-block rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent"
                >
                  Clear All Filters
                </Link>
              </div>
            )}

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
                {pagination.hasPreviousPage && (
                  <Link
                    href={getPageUrl(currentPage - 1)}
                    className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition hover:bg-violet-100 hover:text-primary"
                  >
                    Previous
                  </Link>
                )}

                {Array.from(
                  { length: pagination.totalPages },
                  (_, index) => index + 1
                ).map((pageNumber) => (
                  <Link
                    key={pageNumber}
                    href={getPageUrl(pageNumber)}
                    aria-current={
                      currentPage === pageNumber ? "page" : undefined
                    }
                    className={`rounded-lg border px-4 py-2 text-sm font-semibold transition ${
                      currentPage === pageNumber
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-card text-foreground hover:bg-violet-100 hover:text-primary"
                    }`}
                  >
                    {pageNumber}
                  </Link>
                ))}

                {pagination.hasNextPage && (
                  <Link
                    href={getPageUrl(currentPage + 1)}
                    className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition hover:bg-violet-100 hover:text-primary"
                  >
                    Next
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ExplorePage({
  searchParams,
}: ExplorePageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-background px-6 py-20 text-center">
          <p className="text-lg font-medium text-foreground">
            Loading products...
          </p>
        </main>
      }
    >
      <ExploreContent searchParams={searchParams} />
    </Suspense>
  );
}
