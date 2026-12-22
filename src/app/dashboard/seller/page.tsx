
import SellerSidebar from "@/components/dashboard/SellerSidebar";

export default function SellerDashboardPage() {
  return (
    <main className="flex-1 bg-background px-4 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row">
        <SellerSidebar />

        <section className="flex-1 rounded-xl border border-border bg-card p-6">
          <h1 className="text-3xl font-bold">
            Seller Dashboard
          </h1>

          <p className="mt-2 text-foreground/60">
            Manage your digital products and track your sales.
          </p>
        </section>
      </div>
    </main>
  );
}
