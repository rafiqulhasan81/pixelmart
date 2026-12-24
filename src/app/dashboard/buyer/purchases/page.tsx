
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Purchase = {
  _id: string;
  productId: string;
  productTitle: string;
  sellerName: string;
  price: number;
  currency: string;
  status: string;
  paymentStatus: string;
  paymentMethod: string | null;
  transactionId: string | null;
  createdAt: string;
  canDownload: boolean;
};

export default function BuyerPurchasesPage() {
  const router = useRouter();

  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  // Fetch Purchase History
  const fetchPurchases = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/orders/my-purchases`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        router.replace("/login");
        return;
      }

      if (response.status === 403) {
        router.replace("/unauthorized");
        return;
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to load purchase history."
        );
      }

      setPurchases(
        Array.isArray(data.purchases) ? data.purchases : []
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchPurchases();
  }, [fetchPurchases]);

  // Secure Product Download
  const handleDownload = async (orderId: string) => {
    try {
      setDownloadingId(orderId);
      setError("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/orders/${orderId}/download`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        router.replace("/login");
        return;
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to download this product."
        );
      }

      const downloadUrl = data.data?.downloadUrl;

      if (!downloadUrl) {
        throw new Error("Download link was not provided.");
      }

      // Open the temporary Supabase download link
      window.location.assign(downloadUrl);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Download failed. Please try again."
      );
    } finally {
      setDownloadingId(null);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto flex max-w-6xl min-h-96 items-center justify-center">
          <p className="text-slate-600">
            Loading your purchases...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">

        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              My Purchases
            </h1>

            <p className="mt-2 text-slate-600">
              View your purchased digital products and download your files.
            </p>
          </div>

          <Link
            href="/dashboard/buyer"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Empty Purchases */}
        {purchases.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">
              No Purchases Yet
            </h2>

            <p className="mt-3 text-slate-600">
              You have not purchased any digital products yet.
            </p>

            <Link
              href="/explore"
              className="mt-6 inline-block rounded-xl bg-indigo-700 px-6 py-3 font-semibold text-white transition hover:bg-indigo-800"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {purchases.map((purchase) => (
              <div
                key={purchase._id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-col justify-between gap-5 sm:flex-row">

                  {/* Product Information */}
                  <div className="min-w-0">
                    <h2 className="text-lg font-bold text-slate-900">
                      {purchase.productTitle}
                    </h2>

                    <p className="mt-2 text-sm text-slate-600">
                      Seller: {purchase.sellerName}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-600">
                      <span className="font-semibold text-slate-900">
                        {purchase.currency}{" "}
                        {Number(purchase.price).toFixed(2)}
                      </span>

                      <span>
                        {new Date(
                          purchase.createdAt
                        ).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {/* Payment Status */}
                  <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        purchase.paymentStatus === "paid"
                          ? "bg-green-100 text-green-700"
                          : purchase.paymentStatus === "on_hold"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      Payment: {purchase.paymentStatus}
                    </span>

                    <span className="text-xs capitalize text-slate-500">
                      Order: {purchase.status}
                    </span>

                    {purchase.canDownload ? (
                      <button
                        type="button"
                        onClick={() => handleDownload(purchase._id)}
                        disabled={downloadingId === purchase._id}
                        className="rounded-lg bg-indigo-700 px-5 py-2.5 font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {downloadingId === purchase._id
                          ? "Preparing Download..."
                          : "↓ Download Product"}
                      </button>
                    ) : (
                      <span className="text-xs text-amber-700">
                        Download unavailable
                      </span>
                    )}
                  </div>
                </div>

                {purchase.transactionId && (
                  <p className="mt-4 break-all border-t border-slate-100 pt-4 text-xs text-slate-500">
                    Transaction ID: {purchase.transactionId}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
