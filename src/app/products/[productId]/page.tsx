
import Link from "next/link";
import { Suspense } from "react";
import ProductDetailsContent from "./ProductDetailsContent";

type ProductDetailsPageProps = {
  params: Promise<{
    productId: string;
  }>;
};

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
