
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

type PaymentOrder = {
  _id: string;
  buyerId: string;
  buyerName: string;
  productTitle: string;
  price: number;
  currency: string;
  status: string;
  paymentStatus: string;
  paymentMethod: string | null;
  transactionId: string | null;
  createdAt: string;
};

type PaymentSummary = {
  totalSales: number;
  totalCommission: number;
  totalSellerEarnings: number;
  totalPaidOrders: number;
};

type Pagination = {
  currentPage: number;
  limit: number;
  totalOrders: number;
  totalPages: number;
};

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<PaymentOrder[]>([]);

  const [summary, setSummary] = useState<PaymentSummary>({
    totalSales: 0,
    totalCommission: 0,
    totalSellerEarnings: 0,
    totalPaidOrders: 0,
  });

  const [pagination, setPagination] = useState<Pagination>({
    currentPage: 1,
    limit: 10,
    totalOrders: 0,
    totalPages: 0,
  });

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPayments = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        search,
        paymentStatus,
        page: String(pagination.currentPage),
        limit: String(pagination.limit),
      });

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/orders?${params.toString()}`,
        {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        }
      );

      if (response.status === 401) {
        window.location.href = "/login";
        return;
      }

      if (response.status === 403) {
        window.location.href = "/unauthorized";
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load payments.");
      }

      setPayments(data.orders || []);

      setSummary(
        data.summary || {
          totalSales: 0,
          totalCommission: 0,
          totalSellerEarnings: 0,
          totalPaidOrders: 0,
        }
      );

      setPagination((previous) => ({
        ...previous,
        ...data.pagination,
      }));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading payments."
      );
    } finally {
      setLoading(false);
    }
  }, [
    search,
    paymentStatus,
    pagination.currentPage,
    pagination.limit,
  ]);

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setPagination((previous) => ({
      ...previous,
      currentPage: 1,
    }));

    setSearch(searchInput.trim());
  };

  const handlePaymentStatusChange = (value: string) => {
    setPagination((previous) => ({
      ...previous,
      currentPage: 1,
    }));

    setPaymentStatus(value);
  };

  const formatMoney = (amount: number, currency: string) => {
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

  const getStatusStyle = (value: string) => {
    switch (value) {
      case "paid":
        return "bg-green-500/10 text-green-600";

      case "processing":
        return "bg-amber-500/10 text-amber-600";

      case "on_hold":
        return "bg-orange-500/10 text-orange-600";

      case "failed":
      case "cancelled":
      case "unpaid":
        return "bg-red-500/10 text-red-600";

      default:
        return "bg-muted text-foreground/70";
    }
  };

  const changePage = (nextPage: number) => {
    setPagination((previous) => ({
      ...previous,
      currentPage: nextPage,
    }));
  };

  return (
    <section className="min-w-0 flex-1">
      {/* Page Header */}
      <div className="mb-8">
        <Link
          href="/dashboard/admin"
          className="text-sm text-foreground/60 transition hover:text-primary"
        >
          ← Back to Dashboard
        </Link>

        <div className="mt-5">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Payment Management
          </h1>

          <p className="mt-2 text-sm text-foreground/60">
            Monitor customer payments and SSLCommerz transactions.
          </p>
        </div>
      </div>

      {/* Payment Statistics */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-foreground/60">Total Orders</p>
          <p className="mt-2 text-3xl font-bold">
            {pagination.totalOrders}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-foreground/60">Paid Orders</p>
          <p className="mt-2 text-3xl font-bold text-green-600">
            {summary.totalPaidOrders}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-foreground/60">Total Paid Sales</p>
          <p className="mt-2 text-2xl font-bold">
            {formatMoney(summary.totalSales, "USD")}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-foreground/60">
            Platform Revenue
          </p>
          <p className="mt-2 text-2xl font-bold text-green-600">
            {formatMoney(summary.totalCommission, "USD")}
          </p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Payments Table */}
      <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">
              Payment Transactions
            </h2>

            <p className="mt-1 text-sm text-foreground/60">
              Search and monitor all marketplace payment records.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchPayments}
            disabled={loading}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium transition hover:bg-muted disabled:opacity-50"
          >
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>

        {/* Search and Filter */}
        <form
          onSubmit={handleSearch}
          className="mb-6 grid gap-3 md:grid-cols-3"
        >
          <input
            type="text"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search buyer, order or transaction ID..."
            className="rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
          />

          <select
            value={paymentStatus}
            onChange={(event) =>
              handlePaymentStatusChange(event.target.value)
            }
            className="rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
          >
            <option value="">All Payment Status</option>
            <option value="unpaid">Unpaid</option>
            <option value="processing">Processing</option>
            <option value="paid">Paid</option>
            <option value="on_hold">On Hold</option>
            <option value="failed">Failed</option>
          </select>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-95"
          >
            Search Payments
          </button>
        </form>

        {/* Loading and Payment Records */}
        {loading ? (
          <div className="py-12 text-center text-sm text-foreground/60">
            Loading payment records...
          </div>
        ) : payments.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-medium">No payment records found.</p>
            <p className="mt-2 text-sm text-foreground/60">
              Payment records will appear here when customers place orders.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-foreground/60">
                    <th className="px-4 py-3 font-medium">Order ID</th>
                    <th className="px-4 py-3 font-medium">Buyer</th>
                    <th className="px-4 py-3 font-medium">Product</th>
                    <th className="px-4 py-3 font-medium">Amount</th>
                    <th className="px-4 py-3 font-medium">Method</th>
                    <th className="px-4 py-3 font-medium">Transaction ID</th>
                    <th className="px-4 py-3 font-medium">Payment Status</th>
                    <th className="px-4 py-3 font-medium">Date</th>
                  </tr>
                </thead>

                <tbody>
                  {payments.map((payment) => (
                    <tr
                      key={payment._id}
                      className="border-b border-border"
                    >
                      <td className="px-4 py-4 font-medium">
                        #{payment._id.slice(-8)}
                      </td>

                      <td className="px-4 py-4">
                        <p className="font-medium">{payment.buyerName}</p>
                        <p className="mt-1 text-xs text-foreground/50">
                          {payment.buyerId}
                        </p>
                      </td>

                      <td className="max-w-52 px-4 py-4">
                        <p className="truncate font-medium">
                          {payment.productTitle}
                        </p>
                      </td>

                      <td className="px-4 py-4 font-semibold">
                        {formatMoney(payment.price, payment.currency)}
                      </td>

                      <td className="px-4 py-4">
                        {payment.paymentMethod || "Not selected"}
                      </td>

                      <td className="max-w-48 px-4 py-4">
                        <p className="break-all text-xs">
                          {payment.transactionId || "Not available"}
                        </p>
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(payment.paymentStatus)}`}
                        >
                          {payment.paymentStatus}
                        </span>
                      </td>

                      <td className="px-4 py-4 text-foreground/70">
                        {formatDate(payment.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-foreground/60">
                Showing page {pagination.currentPage} of{" "}
                {pagination.totalPages}
                {" · "}
                {pagination.totalOrders} records
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => changePage(pagination.currentPage - 1)}
                  disabled={pagination.currentPage <= 1}
                  className="rounded-lg border border-border px-4 py-2 text-sm transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <button
                  type="button"
                  onClick={() => changePage(pagination.currentPage + 1)}
                  disabled={
                    pagination.currentPage >= pagination.totalPages
                  }
                  className="rounded-lg border border-border px-4 py-2 text-sm transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
