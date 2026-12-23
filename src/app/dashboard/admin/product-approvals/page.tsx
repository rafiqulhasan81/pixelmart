
"use client";

import { useCallback, useEffect, useState } from "react";

type Product = {
  _id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  imageUrl?: string;
  sellerId: string;
  sellerName: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
};

export default function ProductApprovalsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [processingId, setProcessingId] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/products`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load products.");
      }

      setProducts(Array.isArray(data.products) ? data.products : []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleProductAction = async (
    productId: string,
    action: "approve" | "reject"
  ) => {
    const confirmed = window.confirm(
      action === "approve"
        ? "Are you sure you want to approve this product?"
        : "Are you sure you want to reject this product?"
    );

    if (!confirmed) return;

    try {
      setProcessingId(productId);
      setError("");
      setMessage("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/products/${productId}/${action}`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || `Failed to ${action} product.`
        );
      }

      setProducts((previousProducts) =>
        previousProducts.map((product) =>
          product._id === productId
            ? { ...product, status: action === "approve" ? "approved" : "rejected" }
            : product
        )
      );

      setMessage(
        action === "approve"
          ? "Product approved successfully."
          : "Product rejected successfully."
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const pendingProducts = products.filter(
    (product) => product.status === "pending"
  );

  if (loading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <p className="text-slate-600">Loading products...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
            Admin Dashboard
          </span>

          <h1 className="mt-4 text-3xl font-bold text-slate-900">
            Product Approvals
          </h1>

          <p className="mt-2 text-slate-600">
            Review seller submissions before making them available on PixelMart.
          </p>
        </div>

        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Pending Products
          </p>
          <p className="mt-1 text-3xl font-bold text-slate-900">
            {pendingProducts.length}
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-6 rounded-lg bg-green-50 p-4 text-sm text-green-700">
            {message}
          </div>
        )}

        {pendingProducts.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">
              No Pending Products
            </h2>
            <p className="mt-3 text-slate-600">
              All submitted products have been reviewed.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {pendingProducts.map((product) => (
              <div
                key={product._id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col gap-5 md:flex-row">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      className="h-40 w-full rounded-xl object-cover md:w-52"
                    />
                  ) : (
                    <div className="flex h-40 w-full items-center justify-center rounded-xl bg-slate-100 text-slate-400 md:w-52">
                      No Product Image
                    </div>
                  )}

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="text-xl font-bold text-slate-900">
                        {product.title}
                      </h2>

                      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                        Pending
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {product.description}
                    </p>

                    <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                      <p>
                        <span className="font-semibold text-slate-700">
                          Category:{" "}
                        </span>
                        {product.category}
                      </p>

                      <p>
                        <span className="font-semibold text-slate-700">
                          Price:{" "}
                        </span>
                        ${Number(product.price).toFixed(2)}
                      </p>

                      <p>
                        <span className="font-semibold text-slate-700">
                          Seller:{" "}
                        </span>
                        {product.sellerName || "Unknown"}
                      </p>

                      <p>
                        <span className="font-semibold text-slate-700">
                          Submitted:{" "}
                        </span>
                        {new Date(product.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          handleProductAction(product._id, "approve")
                        }
                        disabled={processingId === product._id}
                        className="rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {processingId === product._id
                          ? "Processing..."
                          : "Approve Product"}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleProductAction(product._id, "reject")
                        }
                        disabled={processingId === product._id}
                        className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {processingId === product._id
                          ? "Processing..."
                          : "Reject Product"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
