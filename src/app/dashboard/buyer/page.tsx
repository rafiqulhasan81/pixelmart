
export default function BuyerDashboardPage() {
  return (
    <main className="flex-1 bg-background px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold">
          Buyer Dashboard
        </h1>

        <p className="mt-2 text-foreground/60">
          Welcome to your PixelMart account.
          Manage your purchases, reviews, and profile.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold">
              My Purchases
            </h2>
            <p className="mt-2 text-sm text-foreground/60">
              View your purchased digital products.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold">
              My Reviews
            </h2>
            <p className="mt-2 text-sm text-foreground/60">
              Manage your product reviews.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold">
              My Profile
            </h2>
            <p className="mt-2 text-sm text-foreground/60">
              View and update your account information.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
