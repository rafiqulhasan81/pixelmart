
"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

type Product = {
  _id: string;
  name: string;
  category: string;
  price: number;
  description: string;
};

type ProductListProps = {
  refreshTrigger: number;
};

export default function ProductList({
  refreshTrigger,
}: ProductListProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`process.env.NEXT_PUBLIC_API_URL/products`);

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data.products);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Something went wrong";
        setError(message);
        toast.error(message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [refreshTrigger]);

  if (loading) {
    return <p className="py-6 text-center">Loading products...</p>;
  }

  if (error) {
    return <p className="py-6 text-center text-red-600">{error}</p>;
  }

  if (products.length === 0) {
    return <p className="py-6 text-center">No products found.</p>;
  }

  return (
    <section className="mx-auto my-10 max-w-5xl px-4">
      <h2 className="mb-6 text-2xl font-bold">Saved Products</h2>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <article
            key={product._id}
            className="rounded-xl border border-border bg-card p-5 shadow-sm"
          >
            <h3 className="text-lg font-bold">{product.name}</h3>

            <p className="mt-2 text-sm text-gray-500">
              {product.category}
            </p>

            <p className="mt-3 font-semibold text-primary">
              ${product.price}
            </p>

            <p className="mt-2 text-sm">{product.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
