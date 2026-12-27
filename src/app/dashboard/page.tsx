import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth-server";

const roleDashboards: Record<string, string> = {
  admin: "/dashboard/admin",
  seller: "/dashboard/seller",
  buyer: "/dashboard/buyer",
};

async function DashboardRedirect() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const role = user.role?.toLowerCase() ?? "";
  const dashboard = roleDashboards[role];

  redirect(dashboard ?? "/unauthorized");
  return null;
}

export default function DashboardPage() {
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
          <DashboardRedirect />
        </Suspense>
      </div>
    </main>
  );
}
