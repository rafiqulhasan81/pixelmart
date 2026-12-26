
import Link from "next/link";
import { Suspense } from "react";

type ProductDetailsPageProps = {
  params: Promise<{
    productId: string;
  }>;
};

type Product = {
  _id: string;
  title: string;
  category: string;
  description?: string;
  shortDescription?: string;
  fullDescription?: string;
  price: number;
  discountPrice?: number | null;
  imageUrl?: string;
  previewImages?: string[];
  previewUrl?: string;
  features?: string[];
  tags?: string[];
  sellerId?: string;
  sellerName: string;
  averageRating?: number;
  reviewCount?: number;
  totalSales?: number;
  status: string;
  createdAt: string;
};

type ApiResponse = {
  success: boolean;
  message: string;
  product?: Product;
};

async function ProductDetailsContent({
  params,
}: ProductDetailsPageProps) {
  const { productId } = await params;

  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  let product: Product | null = null;
  let errorMessage = "";

  try {
    const response = await fetch(
      `${apiUrl.replace(/\/$/, "")}/api/public/product-details/${productId}`,
      {
        cache: "no-store",
      }
    );

    const data: ApiResponse = await response.json();

    if (!response.ok || !data.success || !data.product) {
      errorMessage = data.message || "Product not found.";
    } else {
      product = data.product;
    }
  } catch (error) {
    console.error("Product Details Fetch Error:", error);
    errorMessage =
      "Unable to connect to the server. Please try again later.";
  }

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-6">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-10 text-center">
          <div className="mb-4 text-5xl">🔍</div>

          <h1 className="text-2xl font-bold text-foreground">
            Product Not Found
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            {errorMessage}
          </p>

          <Link
            href="/explore"
            className="mt-7 inline-block rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent"
          >
            Back to Explore
          </Link>
        </div>
      </main>
    );
  }

  const regularPrice = Number(product.price) || 0;
  const discountPrice = Number(product.discountPrice);

  const hasDiscount =
    Number.isFinite(discountPrice) &&
    discountPrice > 0 &&
    discountPrice < regularPrice;

  const finalPrice = hasDiscount ? discountPrice : regularPrice;

  const shortDescription =
    product.shortDescription || product.description || "";

  const fullDescription =
    product.fullDescription ||
    product.description ||
    shortDescription;

  // Combine uploaded preview images and the Supabase preview URL.
  // Remove empty URLs and duplicate images.
  const previewImages = [
    ...new Set(
      [
        ...(Array.isArray(product.previewImages)
          ? product.previewImages
          : []),
        product.previewUrl || "",
      ].filter((image): image is string => Boolean(image))
    ),
  ];

  const features = Array.isArray(product.features)
    ? product.features
    : [];

  const tags = Array.isArray(product.tags) ? product.tags : [];

  const averageRating = Number(product.averageRating) || 0;
  const reviewCount = Number(product.reviewCount) || 0;

  const formatPrice = (price: number) => `$${price.toFixed(2)}`;

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-14">

        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="transition hover:text-primary">
            Home
          </Link>

          <span>/</span>

          <Link href="/explore" className="transition hover:text-primary">
            Explore
          </Link>

          <span>/</span>

          <span className="font-medium text-foreground">
            {product.title}
          </span>
        </div>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">

          {/* Product Images */}
          <div>
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-border bg-card">

              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-4 text-slate-400">
                  <span className="text-8xl">📦</span>
                  <span className="font-medium">
                    No Product Image
                  </span>
                </div>
              )}

              {hasDiscount && (
                <span className="absolute left-5 top-5 rounded-full bg-red-500 px-4 py-2 text-sm font-bold text-white shadow">
                  SALE
                </span>
              )}
            </div>

            {/* Preview Image Gallery */}
            {previewImages.length > 0 && (
              <div className="mt-5">
                <h2 className="mb-4 text-lg font-bold text-foreground">
                  Product Preview
                </h2>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {previewImages.map((image, index) => (
                    <a
                      key={`${image}-${index}`}
                      href={image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group aspect-video overflow-hidden rounded-xl border border-border bg-card"
                    >
                      <img
                        src={image}
                        alt={`${product.title} preview ${index + 1}`}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="flex flex-col">

            {/* Category and Status */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-violet-100 px-4 py-1.5 text-sm font-semibold text-violet-700">
                {product.category}
              </span>

              <span className="rounded-full bg-green-100 px-4 py-1.5 text-sm font-semibold text-green-700">
                ✓ Approved
              </span>
            </div>

            {/* Title */}
            <h1 className="mt-6 text-3xl font-bold leading-tight text-foreground md:text-4xl">
              {product.title}
            </h1>

            {/* Short Description */}
            {shortDescription && (
              <p className="mt-5 text-base leading-8 text-slate-500">
                {shortDescription}
              </p>
            )}

            {/* Seller Information */}
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-border bg-card p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-100 text-xl font-bold text-violet-700">
                {product.sellerName?.charAt(0)?.toUpperCase() || "S"}
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  Created by
                </p>

                <p className="mt-1 font-semibold text-foreground">
                  {product.sellerName}
                </p>
              </div>
            </div>

            {/* Rating and Sales */}
            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <span className="text-lg text-amber-500">★</span>

                <span className="font-semibold text-foreground">
                  {averageRating.toFixed(1)}
                </span>

                <span>
                  ({reviewCount} reviews)
                </span>
              </div>

              <div>
                {Number(product.totalSales) || 0} Sales
              </div>
            </div>

            {/* Pricing */}
            <div className="my-7 border-y border-border py-6">
              <p className="text-sm font-medium text-slate-500">
                Product Price
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="text-4xl font-bold text-primary">
                  {formatPrice(finalPrice)}
                </span>

                {hasDiscount && (
                  <>
                    <span className="text-xl text-slate-400 line-through">
                      {formatPrice(regularPrice)}
                    </span>

                    <span className="rounded-lg bg-red-100 px-3 py-1 text-sm font-bold text-red-600">
                      {Math.round(
                        ((regularPrice - discountPrice) / regularPrice) * 100
                      )}% OFF
                    </span>
                  </>
                )}
              </div>

              <p className="mt-2 text-xs text-slate-500">
                One-time payment. Secure digital delivery.
              </p>
            </div>

            {/* Preview URL */}
            {product.previewUrl && (
              <a
                href={product.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mb-5 block rounded-xl border border-primary px-6 py-3 text-center font-semibold text-primary transition hover:bg-primary hover:text-white"
              >
                ↗ View Live Demo
              </a>
            )}

            {/* Purchase Information */}
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <span className="text-3xl">📥</span>

                <div>
                  <h3 className="font-semibold text-foreground">
                    Digital Product
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    Your digital file will be available for secure download after successful payment.
                  </p>
                </div>
              </div>
            </div>

            {/* Buy Now */}
            <Link
              href={`/checkout?productId=${product._id}`}
              className="mt-7 block rounded-xl bg-primary px-6 py-4 text-center text-lg font-bold text-white shadow-lg transition hover:bg-accent"
            >
              Buy Now - {formatPrice(finalPrice)}
            </Link>

            <Link
              href="/explore"
              className="mt-5 text-center text-sm font-medium text-slate-500 transition hover:text-primary"
            >
              ← Continue Exploring
            </Link>
          </div>
        </div>

        {/* Full Product Description */}
        <section className="mt-16 border-t border-border pt-12">
          <h2 className="text-2xl font-bold text-foreground">
            About This Product
          </h2>

          <p className="mt-5 max-w-4xl whitespace-pre-line text-base leading-8 text-slate-600">
            {fullDescription || "No additional description available."}
          </p>
        </section>

        {/* Product Features */}
        {features.length > 0 && (
          <section className="mt-14 border-t border-border pt-12">
            <h2 className="text-2xl font-bold text-foreground">
              What&apos;s Included
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Key features of this digital product.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <div
                  key={`${feature}-${index}`}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 font-bold text-green-700">
                    ✓
                  </span>

                  <span className="font-medium text-foreground">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Product Tags */}
        {tags.length > 0 && (
          <section className="mt-14 border-t border-border pt-12">
            <h2 className="text-xl font-bold text-foreground">
              Related Tags
            </h2>

            <div className="mt-5 flex flex-wrap gap-3">
              {tags.map((tag, index) => (
                <span
                  key={`${tag}-${index}`}
                  className="rounded-full border border-border bg-card px-4 py-2 text-sm text-slate-500"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Bottom Purchase Section */}
        <section className="mt-16 rounded-2xl border border-border bg-card p-8 text-center md:p-12">
          <h2 className="text-2xl font-bold text-foreground">
            Ready to Get This Product?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500">
            Complete your purchase and get secure access to your digital product.
          </p>

          <Link
            href={`/checkout?productId=${product._id}`}
            className="mt-7 inline-block rounded-xl bg-primary px-10 py-4 font-bold text-white transition hover:bg-accent"
          >
            Purchase Now - {formatPrice(finalPrice)}
          </Link>
        </section>

      </div>
    </main>
  );
}

export default function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-background">
          <p className="text-lg font-medium text-foreground">
            Loading product details...
          </p>
        </main>
      }
    >
      <ProductDetailsContent params={params} />
    </Suspense>
  );
}
