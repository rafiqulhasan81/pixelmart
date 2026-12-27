"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { API_URL, authFetch } from "@/lib/api";

type EarningSummary = {
  totalSales: number;
  totalCommission: number;
  totalEarnings: number;
  totalPaidOrders: number;
};

type PaidOrder = {
  _id: string;
  buyerName: string;
  productTitle: string;
  price: number;
  commission: number;
  sellerEarning: number;
  currency: string;
  paymentStatus: string;
  createdAt: string;
};

export default function SellerEarningsPage() {
  const [summary, setSummary] = useState<EarningSummary>({
    totalSales: 0,
    totalCommission: 0,
    totalEarnings: 0,
    totalPaidOrders: 0,
  });

  const [recentOrders, setRecentOrders] = useState<PaidOrder[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEarnings = useCallback(async () => {
    try {
      setLoading(true);

      const [summaryResponse, ordersResponse] = await Promise.all([
        authFetch(`${API_URL}/api/seller/earnings`, {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        }),
        authFetch(`${API_URL}/api/seller/orders?paymentStatus=paid&limit=5`, {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        }).catch(() => null),
      ]);

      if (summaryResponse.status === 401 || ordersResponse?.status === 401) {
        window.location.href = "/login";
        return;
      }

      if (summaryResponse.status === 403 || ordersResponse?.status === 403) {
        window.location.href = "/unauthorized";
        return;
      }

      const data = await summaryResponse.json();

      if (!summaryResponse.ok) {
        throw new Error(data.message || "Failed to load your earnings.");
      }

      const earnings = data.summary || {};

      setSummary({
        totalSales: earnings.totalSales || 0,
        totalCommission: earnings.totalCommission || 0,
        totalEarnings: earnings.totalEarnings || 0,
        totalPaidOrders: earnings.totalPaidOrders || 0,
      });

      if (ordersResponse?.ok) {
        const ordersData = await ordersResponse.json();
        setRecentOrders(
          Array.isArray(ordersData.orders) ? ordersData.orders : [],
        );
      } else {
        setRecentOrders([]);
      }
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading your earnings.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEarnings();
  }, [fetchEarnings]);

  const formatMoney = (amount: number, currency = "USD") => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency || "USD",
    }).format(amount || 0);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <main className="flex-1 bg-background px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <section className="min-w-0 flex-1">
          {/* Page Header */}
          <div className="mb-8">
            <Link
              href="/dashboard/seller"
              className="text-sm text-foreground/60 transition hover:text-primary"
            >
              ← Back to Dashboard
            </Link>

            <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold sm:text-3xl">Earnings</h1>

                <p className="mt-2 text-sm text-foreground/60">
                  Track your paid sales, platform commission and total earnings.
                </p>
              </div>

              <button
                type="button"
                onClick={fetchEarnings}
                disabled={loading}
                className="rounded-lg border border-border px-4 py-2 text-sm font-medium transition hover:bg-muted disabled:opacity-50"
              >
                {loading ? "Loading..." : "Refresh"}
              </button>
            </div>
          </div>

          {/* Earnings Summary */}
          <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-xl border border-border bg-card p-5">
              <p className="text-sm text-foreground/60">Total Paid Sales</p>
              <p className="mt-2 text-2xl font-bold">
                {loading ? "—" : formatMoney(summary.totalSales)}
              </p>
              <p className="mt-1 text-xs text-foreground/50">
                {loading
                  ? "Loading..."
                  : `From ${summary.totalPaidOrders} paid order${
                      summary.totalPaidOrders === 1 ? "" : "s"
                    }`}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <p className="text-sm text-foreground/60">Your Earnings (90%)</p>
              <p className="mt-2 text-2xl font-bold text-green-600">
                {loading ? "—" : formatMoney(summary.totalEarnings)}
              </p>
              <p className="mt-1 text-xs text-foreground/50">
                Amount credited to you after commission
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <p className="text-sm text-foreground/60">
                Platform Commission (10%)
              </p>
              <p className="mt-2 text-2xl font-bold">
                {loading ? "—" : formatMoney(summary.totalCommission)}
              </p>
              <p className="mt-1 text-xs text-foreground/50">
                Retained by PixelMart
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <p className="text-sm text-foreground/60">Paid Orders</p>
              <p className="mt-2 text-3xl font-bold">
                {loading ? "—" : summary.totalPaidOrders}
              </p>
              <p className="mt-1 text-xs text-foreground/50">
                Only paid orders are counted
              </p>
            </div>
          </div>

          {/* How Earnings Work */}
          <div className="mb-6 rounded-xl border border-border bg-card p-5 sm:p-6">
            <h2 className="text-lg font-semibold">How Your Earnings Work</h2>

            <p className="mt-2 text-sm text-foreground/60">
              Every time a buyer completes payment for one of your products,
              PixelMart keeps a 10% platform commission and the remaining 90% is
              added to your earnings. Orders that are unpaid, processing, failed
              or on hold are not counted until payment succeeds.
            </p>

            <div className="mt-5 flex h-3 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full w-[90%] bg-green-500" />
              <div className="h-full w-[10%] bg-indigo-500" />
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-2">
                <span className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-green-500" />
                <div>
                  <p className="text-sm font-medium">Your Earnings — 90%</p>
                  <p className="text-xs text-foreground/60">
                    {formatMoney(
                      summary.totalPaidOrders > 0 ? summary.totalEarnings : 0,
                    )}{" "}
                    of your paid sales
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <span className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-indigo-500" />
                <div>
                  <p className="text-sm font-medium">
                    Platform Commission — 10%
                  </p>
                  <p className="text-xs text-foreground/60">
                    {formatMoney(
                      summary.totalPaidOrders > 0 ? summary.totalCommission : 0,
                    )}{" "}
                    of your paid sales
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Paid Orders */}
          <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Recent Paid Orders</h2>
                <p className="mt-1 text-sm text-foreground/60">
                  Your latest paid orders and the earnings they generated.
                </p>
              </div>

              <Link
                href="/dashboard/seller/orders"
                className="text-sm font-semibold text-primary transition hover:underline"
              >
                View All Orders →
              </Link>
            </div>

            {loading ? (
              <div className="py-12 text-center text-sm text-foreground/60">
                Loading recent paid orders...
              </div>
            ) : recentOrders.length === 0 ? (
              <div className="py-12 text-center">
                <p className="font-medium">No paid orders yet.</p>
                <p className="mt-2 text-sm text-foreground/60">
                  Earnings will appear here once a customer completes payment
                  for one of your products.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-border text-foreground/60">
                      <th className="px-4 py-3 font-medium">Order</th>
                      <th className="px-4 py-3 font-medium">Buyer</th>
                      <th className="px-4 py-3 font-medium">Product</th>
                      <th className="px-4 py-3 font-medium">Sale Price</th>
                      <th className="px-4 py-3 font-medium">
                        Commission (10%)
                      </th>
                      <th className="px-4 py-3 font-medium">
                        Your Earning (90%)
                      </th>
                      <th className="px-4 py-3 font-medium">Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order._id} className="border-b border-border">
                        <td className="px-4 py-4 font-medium">
                          #{order._id.slice(-8)}
                        </td>

                        <td className="px-4 py-4">{order.buyerName}</td>

                        <td className="max-w-52 px-4 py-4">
                          <p className="truncate font-medium">
                            {order.productTitle}
                          </p>
                        </td>

                        <td className="px-4 py-4 font-semibold">
                          {formatMoney(order.price, order.currency)}
                        </td>

                        <td className="px-4 py-4 text-foreground/70">
                          {formatMoney(order.commission, order.currency)}
                        </td>

                        <td className="px-4 py-4 font-semibold text-green-600">
                          {formatMoney(order.sellerEarning, order.currency)}
                        </td>

                        <td className="px-4 py-4 text-foreground/70">
                          {formatDate(order.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
