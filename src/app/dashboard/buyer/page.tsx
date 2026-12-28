
import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth-server";
import DashboardHeader from "@/components/shared/DashboardHeader";

async function BuyerDashboardContent() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (user.role !== "buyer") {
    redirect("/unauthorized");
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary transition hover:text-accent"
        >
          ← Back to Home
        </Link>
      </div>

      <DashboardHeader
        title="Buyer Dashboard"
        description={`Welcome, ${user.name}! Manage your purchases, reviews, and profile.`}
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

        {/* My Purchases */}
        <Link
          href="/dashboard/buyer/purchases"
          className="block rounded-xl border border-border bg-card p-6 transition hover:border-primary hover:shadow-md"
        >
          <h2 className="text-lg font-semibold">
            My Purchases
          </h2>

          <p className="mt-2 text-sm text-foreground/60">
            View your purchased digital products and download your files.
          </p>

          <span className="mt-4 inline-block text-sm font-semibold text-primary">
            View Purchases →
          </span>
        </Link>

        {/* My Reviews */}
        <Link
          href="/dashboard/buyer/reviews"
          className="block rounded-xl border border-border bg-card p-6 transition hover:border-primary hover:shadow-md"
        >
          <h2 className="text-lg font-semibold">
            My Reviews
          </h2>

          <p className="mt-2 text-sm text-foreground/60">
            View, write, and manage your product reviews.
          </p>

          <span className="mt-4 inline-block text-sm font-semibold text-primary">
            Manage Reviews →
          </span>
        </Link>

        {/* My Profile */}
        <Link
          href="/dashboard/buyer/profile"
          className="block rounded-xl border border-border bg-card p-6 transition hover:border-primary hover:shadow-md"
        >
          <h2 className="text-lg font-semibold">
            My Profile
          </h2>

          <p className="mt-2 text-sm text-foreground/60">
            View and update your account information.
          </p>

          <span className="mt-4 inline-block text-sm font-semibold text-primary">
            Manage Profile →
          </span>
        </Link>

      </div>
    </>
  );
}

export default function BuyerDashboardPage() {
  return (
    <main className="flex-1 bg-background px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <Suspense
          fallback={
            <p className="py-10 text-center text-foreground/60">
              Loading your dashboard...
            </p>
          }
        >
          <BuyerDashboardContent />
        </Suspense>
      </div>
    </main>
  );
}
