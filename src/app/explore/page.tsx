
import Image from "next/image";
import Link from "next/link";
import { exploreProducts } from "@/data/exploreProducts";
import ProductSearch from "@/components/explore/ProductSearch";
import ProductFilters from "@/components/explore/ProductFilters";
import PriceFilter from "@/components/explore/PriceFilter";
import RatingFilter from "@/components/explore/RatingFilter";
import FileTypeFilter from "@/components/explore/FileTypeFilter";

export const instant = false;

type ExplorePageProps = {
  searchParams: Promise<{
    search?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    rating?: string;
    fileType?: string;
  }>;
};

export default async function ExplorePage({
  searchParams,
}: ExplorePageProps) {
  const {
    search = "",
    category = "",
    minPrice = "",
    maxPrice = "",
    rating = "",
    fileType = "",
  } = await searchParams;

  const query = search.trim().toLowerCase();

  const min = minPrice ? Number(minPrice) : 0;
  const max = maxPrice ? Number(maxPrice) : Infinity;
  const minRating = rating ? Number(rating) : 0;

  const filteredProducts = exploreProducts.filter((product) => {
    const matchesSearch =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.creator.toLowerCase().includes(query) ||
      product.software.toLowerCase().includes(query) ||
      product.fileType.toLowerCase().includes(query);

    const matchesCategory =
      !category || product.category === category;

    const matchesMinPrice = product.price >= min;
    const matchesMaxPrice = product.price <= max;

    const matchesRating = product.rating >= minRating;

    const matchesFileType =
      !fileType || product.fileType === fileType;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesRating &&
      matchesFileType
    );
  });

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

            {/* Category */}
            <div className="mt-7">
              <h3 className="mb-4 font-semibold text-foreground">
                Categories
              </h3>

              <ProductFilters
                initialSearch={search}
                initialCategory={category}
              />
            </div>

            {/* Price */}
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

            {/* Rating */}
            <div className="mt-7 border-t border-border pt-6">
              <h3 className="mb-4 font-semibold text-foreground">
                Minimum Rating
              </h3>

              <RatingFilter
                initialSearch={search}
                initialCategory={category}
                initialMinPrice={minPrice}
                initialMaxPrice={maxPrice}
                initialRating={rating}
              />
            </div>

            {/* File Type */}
            <div className="mt-7 border-t border-border pt-6">
              <h3 className="mb-4 font-semibold text-foreground">
                File Type
              </h3>

              <FileTypeFilter
                initialSearch={search}
                initialCategory={category}
                initialMinPrice={minPrice}
                initialMaxPrice={maxPrice}
                initialRating={rating}
                initialFileType={fileType}
              />
            </div>
          </aside>

          {/* Product Content */}
          <div className="lg:col-span-3">
            {/* Search and Sorting */}
            <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <ProductSearch initialSearch={search} />

              <select
                className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none"
                defaultValue="popular"
              >
                <option value="popular">Most Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="recent">Newest First</option>
                <option value="best-selling">Best Selling</option>
              </select>
            </div>

            {/* Results Information */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-slate-600">
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {filteredProducts.length}
                </span>{" "}
                products
              </p>

              <span className="text-xs text-slate-500">
                Demo Products
              </span>
            </div>

            {/* Product Grid / Empty State */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group overflow-hidden rounded-2xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <Link
                      href={`/products/${product.id}`}
                      className="relative block aspect-[3/2] overflow-hidden bg-violet-50"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    </Link>

                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-accent">
                          {product.category}
                        </span>

                        <span className="text-sm text-amber-500">
                          ★ {product.rating.toFixed(1)}
                        </span>
                      </div>

                      <h2 className="mt-4 font-bold text-foreground transition group-hover:text-accent">
                        {product.name}
                      </h2>

                      <p className="mt-2 text-sm text-slate-500">
                        By {product.creator}
                      </p>

                      <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                        <div>
                          <p className="text-lg font-bold text-primary">
                            ${product.price}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {product.purchaseCount} purchases
                          </p>
                        </div>

                        <Link
                          href={`/products/${product.id}`}
                          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-card px-6 py-16 text-center">
                <div className="mb-4 text-5xl">🔍</div>

                <h2 className="text-xl font-bold text-foreground">
                  No Products Found
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                  We couldn't find any products matching your filters.
                  Try changing your search or selected filters.
                </p>

                <Link
                  href="/explore"
                  className="mt-6 inline-block rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent"
                >
                  Clear All Filters
                </Link>
              </div>
            )}

            {/* Pagination Placeholder */}
            <div className="mt-12 flex justify-center">
              <p className="rounded-lg border border-border bg-card px-5 py-3 text-sm text-slate-500">
                Pagination will be available soon.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
