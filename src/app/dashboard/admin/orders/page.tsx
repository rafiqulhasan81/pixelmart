
"use client";

import { Fragment, useCallback, useEffect, useState } from "react";
import Link from "next/link";

type Order = {
  _id: string;
  buyerId: string;
  buyerName: string;
  productId: string;
  productTitle: string;
  sellerId: string;
  sellerName: string;
  price: number;
  commission: number;
  sellerEarning: number;
  currency: string;
  status: string;
  paymentStatus: string;
  paymentMethod: string | null;
  transactionId: string | null;
  createdAt: string;
};

type OrderSummary = {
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

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const [summary, setSummary] = useState<OrderSummary>({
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
  const [status, setStatus] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        search,
        paymentStatus,
        status,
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
        throw new Error(data.message || "Failed to load orders.");
      }

      setOrders(data.orders || []);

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
          : "Something went wrong while loading orders."
      );
    } finally {
      setLoading(false);
    }
  }, [
    search,
    paymentStatus,
    status,
    pagination.currentPage,
    pagination.limit,
  ]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setPagination((previous) => ({
      ...previous,
      currentPage: 1,
    }));

    setSearch(searchInput.trim());
  };

  const handleFilterChange = (
    type: "paymentStatus" | "status",
    value: string
  ) => {
    setPagination((previous) => ({
      ...previous,
      currentPage: 1,
    }));

    if (type === "paymentStatus") {
      setPaymentStatus(value);
    } else {
      setStatus(value);
    }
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
      case "completed":
        return "bg-green-500/10 text-green-600";

      case "processing":
      case "pending":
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
    setSelectedOrderId(null);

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
            Manage Orders
          </h1>

          <p className="mt-2 text-sm text-foreground/60">
            Monitor marketplace orders, sales and platform commissions.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-foreground/60">Total Orders</p>
          <p className="mt-2 text-3xl font-bold">
            {pagination.totalOrders}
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
            Platform Commission (10%)
          </p>
          <p className="mt-2 text-2xl font-bold text-green-600">
            {formatMoney(summary.totalCommission, "USD")}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-foreground/60">
            Seller Earnings (90%)
          </p>
          <p className="mt-2 text-2xl font-bold">
            {formatMoney(summary.totalSellerEarnings, "USD")}
          </p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Orders Table */}
      <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">
              Marketplace Orders
            </h2>
            <p className="mt-1 text-sm text-foreground/60">
              View and search all customer orders.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchOrders}
            disabled={loading}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium transition hover:bg-muted disabled:opacity-50"
          >
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>

        {/* Search and Filters */}
        <form
          onSubmit={handleSearch}
          className="mb-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4"
        >
          <input
            type="text"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search order, buyer, seller..."
            className="rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
          />

          <select
            value={paymentStatus}
            onChange={(event) =>
              handleFilterChange("paymentStatus", event.target.value)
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

          <select
            value={status}
            onChange={(event) =>
              handleFilterChange("status", event.target.value)
            }
            className="rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
          >
            <option value="">All Order Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-95"
          >
            Search Orders
          </button>
        </form>

        {/* Loading and Orders */}
        {loading ? (
          <div className="py-12 text-center text-sm text-foreground/60">
            Loading marketplace orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-medium">No orders found.</p>
            <p className="mt-2 text-sm text-foreground/60">
              Orders will appear here when customers make purchases.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1100px] text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-foreground/60">
                    <th className="px-4 py-3 font-medium">Order</th>
                    <th className="px-4 py-3 font-medium">Buyer</th>
                    <th className="px-4 py-3 font-medium">Product</th>
                    <th className="px-4 py-3 font-medium">Seller</th>
                    <th className="px-4 py-3 font-medium">Amount</th>
                    <th className="px-4 py-3 font-medium">Payment</th>
                    <th className="px-4 py-3 font-medium">Date</th>
                    <th className="px-4 py-3 font-medium">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (
                    <Fragment key={order._id}>
                      <tr className="border-b border-border">
                        <td className="px-4 py-4">
                          <p className="font-medium">
                            #{order._id.slice(-8)}
                          </p>
                          <p className="mt-1 text-xs text-foreground/50">
                            {order.status}
                          </p>
                        </td>

                        <td className="px-4 py-4">
                          <p className="font-medium">{order.buyerName}</p>
                        </td>

                        <td className="max-w-52 px-4 py-4">
                          <p className="truncate font-medium">
                            {order.productTitle}
                          </p>
                        </td>

                        <td className="px-4 py-4">
                          {order.sellerName}
                        </td>

                        <td className="px-4 py-4">
                          <p className="font-semibold">
                            {formatMoney(order.price, order.currency)}
                          </p>
                          <p className="mt-1 text-xs text-foreground/50">
                            Commission:{" "}
                            {formatMoney(order.commission, order.currency)}
                          </p>
                        </td>

                        <td className="px-4 py-4">
                          <span
                            className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(order.paymentStatus)}`}
                          >
                            {order.paymentStatus}
                          </span>

                          {order.paymentMethod && (
                            <p className="mt-1 text-xs text-foreground/50">
                              {order.paymentMethod}
                            </p>
                          )}
                        </td>

                        <td className="px-4 py-4 text-foreground/70">
                          {formatDate(order.createdAt)}
                        </td>

                        <td className="px-4 py-4">
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedOrderId(
                                selectedOrderId === order._id
                                  ? null
                                  : order._id
                              )
                            }
                            className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                          >
                            {selectedOrderId === order._id
                              ? "Hide Details"
                              : "View Details"}
                          </button>
                        </td>
                      </tr>

                      {/* Expanded Order Details */}
                      {selectedOrderId === order._id && (
                        <tr className="border-b border-border bg-muted/30">
                          <td colSpan={8} className="p-5">
                            <h3 className="mb-4 text-lg font-semibold">
                              Order Details
                            </h3>

                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                              <div>
                                <p className="text-xs text-foreground/50">
                                  Full Order ID
                                </p>
                                <p className="mt-1 break-all text-sm font-medium">
                                  {order._id}
                                </p>
                              </div>

                              <div>
                                <p className="text-xs text-foreground/50">
                                  Buyer
                                </p>
                                <p className="mt-1 text-sm font-medium">
                                  {order.buyerName}
                                </p>
                                <p className="break-all text-xs text-foreground/50">
                                  {order.buyerId}
                                </p>
                              </div>

                              <div>
                                <p className="text-xs text-foreground/50">
                                  Seller
                                </p>
                                <p className="mt-1 text-sm font-medium">
                                  {order.sellerName}
                                </p>
                                <p className="break-all text-xs text-foreground/50">
                                  {order.sellerId}
                                </p>
                              </div>

                              <div>
                                <p className="text-xs text-foreground/50">
                                  Product
                                </p>
                                <p className="mt-1 text-sm font-medium">
                                  {order.productTitle}
                                </p>
                                <p className="break-all text-xs text-foreground/50">
                                  {order.productId}
                                </p>
                              </div>

                              <div>
                                <p className="text-xs text-foreground/50">
                                  Transaction ID
                                </p>
                                <p className="mt-1 break-all text-sm font-medium">
                                  {order.transactionId || "Not available"}
                                </p>
                              </div>

                              <div>
                                <p className="text-xs text-foreground/50">
                                  Payment Method
                                </p>
                                <p className="mt-1 text-sm font-medium">
                                  {order.paymentMethod || "Not selected"}
                                </p>
                              </div>

                              <div>
                                <p className="text-xs text-foreground/50">
                                  Product Price
                                </p>
                                <p className="mt-1 text-sm font-medium">
                                  {formatMoney(order.price, order.currency)}
                                </p>
                              </div>

                              <div>
                                <p className="text-xs text-foreground/50">
                                  Platform Commission (10%)
                                </p>
                                <p className="mt-1 text-sm font-medium text-green-600">
                                  {formatMoney(
                                    order.commission,
                                    order.currency
                                  )}
                                </p>
                              </div>

                              <div>
                                <p className="text-xs text-foreground/50">
                                  Seller Earnings (90%)
                                </p>
                                <p className="mt-1 text-sm font-medium">
                                  {formatMoney(
                                    order.sellerEarning,
                                    order.currency
                                  )}
                                </p>
                              </div>

                              <div>
                                <p className="text-xs text-foreground/50">
                                  Order Status
                                </p>
                                <p className="mt-1 text-sm font-medium">
                                  {order.status}
                                </p>
                              </div>

                              <div>
                                <p className="text-xs text-foreground/50">
                                  Payment Status
                                </p>
                                <p className="mt-1 text-sm font-medium">
                                  {order.paymentStatus}
                                </p>
                              </div>

                              <div>
                                <p className="text-xs text-foreground/50">
                                  Order Date
                                </p>
                                <p className="mt-1 text-sm font-medium">
                                  {formatDate(order.createdAt)}
                                </p>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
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
                {pagination.totalOrders} orders
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    changePage(pagination.currentPage - 1)
                  }
                  disabled={pagination.currentPage <= 1}
                  className="rounded-lg border border-border px-4 py-2 text-sm transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <button
                  type="button"
                  onClick={() =>
                    changePage(pagination.currentPage + 1)
                  }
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
