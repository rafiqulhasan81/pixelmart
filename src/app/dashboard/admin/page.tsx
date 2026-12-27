
import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth-server";
import DashboardHeader from "@/components/shared/DashboardHeader";
import AdminSidebar from "@/components/dashboard/AdminSidebar";

async function AdminDashboardContent() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (user.role !== "admin") {
    redirect("/unauthorized");
  }

  const cardClassName =
    "group rounded-xl border border-border bg-card p-6 transition hover:border-primary hover:shadow-md";

  return (
    <section className="min-w-0 flex-1">
      <DashboardHeader
        title="Admin Dashboard"
        description={`Welcome, ${user.name}! Manage your PixelMart marketplace.`}
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* Total Users */}
        <Link href="/dashboard/admin/users" className={cardClassName}>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Total Users</h2>
            <span className="text-foreground/50 transition group-hover:translate-x-1 group-hover:text-primary">
              →
            </span>
          </div>

          <p className="mt-2 text-sm text-foreground/60">
            Manage all registered users.
          </p>

          <p className="mt-4 text-sm font-medium text-primary">
            Manage Users →
          </p>
        </Link>

        {/* Seller Applications */}
        <Link
          href="/dashboard/admin/seller-applications"
          className={cardClassName}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">
              Seller Applications
            </h2>
            <span className="text-foreground/50 transition group-hover:translate-x-1 group-hover:text-primary">
              →
            </span>
          </div>

          <p className="mt-2 text-sm text-foreground/60">
            Review and approve seller applications.
          </p>

          <p className="mt-4 text-sm font-medium text-primary">
            Manage Applications →
          </p>
        </Link>

        {/* Product Approvals */}
        <Link
          href="/dashboard/admin/product-approvals"
          className={cardClassName}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Product Approvals</h2>
            <span className="text-foreground/50 transition group-hover:translate-x-1 group-hover:text-primary">
              →
            </span>
          </div>

          <p className="mt-2 text-sm text-foreground/60">
            Review products submitted by sellers.
          </p>

          <p className="mt-4 text-sm font-medium text-primary">
            Review Products →
          </p>
        </Link>

        {/* Orders */}
        <Link href="/dashboard/admin/orders" className={cardClassName}>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Orders</h2>
            <span className="text-foreground/50 transition group-hover:translate-x-1 group-hover:text-primary">
              →
            </span>
          </div>

          <p className="mt-2 text-sm text-foreground/60">
            Monitor marketplace orders.
          </p>

          <p className="mt-4 text-sm font-medium text-primary">
            Manage Orders →
          </p>
        </Link>

        {/* Payments */}
        <Link
          href="/dashboard/admin/payments"
          className={cardClassName}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Payments</h2>
            <span className="text-foreground/50 transition group-hover:translate-x-1 group-hover:text-primary">
              →
            </span>
          </div>

          <p className="mt-2 text-sm text-foreground/60">
            Monitor payments and platform commissions.
          </p>

          <p className="mt-4 text-sm font-medium text-primary">
            Manage Payments →
          </p>
        </Link>

        {/* Reviews */}
        <Link href="/dashboard/admin/reviews" className={cardClassName}>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Reviews</h2>
            <span className="text-foreground/50 transition group-hover:translate-x-1 group-hover:text-primary">
              →
            </span>
          </div>

          <p className="mt-2 text-sm text-foreground/60">
            View and manage customer reviews.
          </p>

          <p className="mt-4 text-sm font-medium text-primary">
            Manage Reviews →
          </p>
        </Link>
      </div>
    </section>
  );
}

export default function AdminDashboardPage() {
  return (
    <>
      

      {/* Admin Dashboard Content */}
      <main className="flex-1 bg-background px-4 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row">
        <Suspense fallback={
              <p className="flex-1 py-10 text-center text-foreground/60">
                Loading admin dashboard...
              </p>
            }>  <AdminSidebar /></Suspense>

          <Suspense
            fallback={
              <p className="flex-1 py-10 text-center text-foreground/60">
                Loading admin dashboard...
              </p>
            }
          >
            <AdminDashboardContent />
          </Suspense>
        </div>
      </main>
    </>
  );
}
