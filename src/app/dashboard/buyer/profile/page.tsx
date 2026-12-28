
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth-server";
import DashboardHeader from "@/components/shared/DashboardHeader";
import ProfileForm from "./ProfileForm";

async function BuyerProfileContent() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (user.role !== "buyer") {
    redirect("/unauthorized");
  }

  return (
    <>
      <DashboardHeader
        title="My Profile"
        description="View your account information and manage your personal details."
      />

      <div className="mx-auto max-w-3xl rounded-xl border border-border bg-card p-6 sm:p-8">
        {/* Personal Information */}
        <div className="mb-6 border-b border-border pb-5">
          <h2 className="text-xl font-semibold">
            Personal Information
          </h2>

          <p className="mt-2 text-sm text-foreground/60">
            Your account information is displayed below.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <p className="text-sm text-foreground/60">
              Full Name
            </p>
            <p className="mt-1 font-medium">
              {user.name || "Not provided"}
            </p>
          </div>

          <div>
            <p className="text-sm text-foreground/60">
              Email Address
            </p>
            <p className="mt-1 break-all font-medium">
              {user.email || "Not provided"}
            </p>
          </div>
        </div>

        {/* Editable Profile Information */}
        <div className="mt-8 border-t border-border pt-6">
          <h2 className="text-xl font-semibold">
            Update Your Details
          </h2>

          <p className="mt-2 text-sm text-foreground/60">
            Keep your contact information up to date for secure payments.
          </p>

          <ProfileForm
            name={user.name || ""}
            image={user.image || ""}
            phone={user.phone || ""}
            city={user.city || ""}
            address={user.address || ""}
          />
        </div>
      </div>
    </>
  );
}

export default function BuyerProfilePage() {
  return (
    <main className="flex-1 bg-background px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <Suspense
          fallback={
            <p className="py-10 text-center text-foreground/60">
              Loading your profile...
            </p>
          }
        >
          <BuyerProfileContent />
        </Suspense>
      </div>
    </main>
  );
}
