
import { Suspense } from "react";
import { redirect } from "next/navigation";
import SellerSidebar from "@/components/dashboard/SellerSidebar";
import DashboardHeader from "@/components/shared/DashboardHeader";
import { getCurrentUser } from "@/lib/auth-server";

async function SellerDashboardContent() {
  const user = await getCurrentUser();
  

  if (!user) {
    redirect("/login");
  }

  if (user.role !== "seller") {
    redirect("/unauthorized");
  }

  return (
    <section className="min-w-0 flex-1">
      <DashboardHeader
        title="Seller Dashboard"
        description={`Welcome, ${user.name}! Manage your digital products and track your sales.`}
      />

      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-xl font-semibold">
          Welcome, Seller!
        </h2>

        <p className="mt-2 text-sm text-foreground/60">
          Your seller workspace is ready. You can manage
          your products, orders, earnings, and profile here.
        </p>
      </div>
    </section>
  );
}

export default function SellerDashboardPage() {
  return (
    <main className="flex-1 bg-background px-4 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row">
      

        <Suspense
          fallback={
            <p className="flex-1 py-10 text-center text-foreground/60">
              Loading seller dashboard...
            </p>
          }
        >
          <SellerSidebar />
        </Suspense>

        <Suspense
          fallback={
            <p className="flex-1 py-10 text-center text-foreground/60">
              Loading seller dashboard...
            </p>
          }
        >
          <SellerDashboardContent />
        </Suspense>
      </div>
    </main>
  );
}
