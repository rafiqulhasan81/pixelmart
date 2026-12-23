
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
  description: string;
  price: number;
  category: string;
  imageUrl?: string;
  sellerName: string;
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
    errorMessage = "Unable to connect to the server. Please try again later.";
  }

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-6">
        <div className="max-w-md rounded-2xl border border-border bg-card p-10 text-center">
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

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-slate-500">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/explore" className="hover:text-primary">
            Explore
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{product.title}</span>
        </div>

        {/* Product Details */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Product Image */}
          <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-border bg-violet-50">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-4 text-violet-400">
                <span className="text-8xl">📦</span>
                <span className="font-medium">No Product Image</span>
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-violet-100 px-4 py-1.5 text-sm font-medium text-accent">
                {product.category}
              </span>

              <span className="rounded-full bg-green-100 px-4 py-1.5 text-sm font-medium text-green-700">
                Approved
              </span>
            </div>

            <h1 className="mt-6 text-3xl font-bold leading-tight text-foreground md:text-4xl">
              {product.title}
            </h1>

            <p className="mt-4 text-sm text-slate-500">
              Created by{" "}
              <span className="font-semibold text-foreground">
                {product.sellerName}
              </span>
            </p>

            <div className="my-7 border-y border-border py-6">
              <p className="text-sm font-medium text-slate-500">
                Product Price
              </p>

              <p className="mt-2 text-4xl font-bold text-primary">
                ${product.price.toFixed(2)}
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-foreground">
                Product Description
              </h2>

              <p className="mt-3 whitespace-pre-line text-base leading-8 text-slate-600">
                {product.description}
              </p>
            </div>

            <div className="mt-8 rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📥</span>
                <div>
                  <h3 className="font-semibold text-foreground">
                    Digital Product
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Secure digital delivery after successful purchase.
                  </p>
                </div>
              </div>
            </div>

            {/* Purchase Button */}
            <Link
              href={`/checkout?productId=${product._id}`}
              className="mt-8 block rounded-xl bg-primary px-6 py-4 text-center font-semibold text-white transition hover:bg-accent"
            >
              Buy Now - ${product.price.toFixed(2)}
            </Link>

            <Link
              href="/explore"
              className="mt-4 text-center text-sm font-medium text-slate-500 transition hover:text-primary"
            >
              ← Continue Exploring
            </Link>
          </div>
        </div>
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
