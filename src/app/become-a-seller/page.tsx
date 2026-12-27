import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth-server";
import BecomeSellerForm from "./BecomeSellerForm";

async function BecomeSellerContent() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  // Only buyers can apply. Existing sellers/admins already have their role.
  if (user.role !== "buyer") {
    redirect("/dashboard");
  }

  return <BecomeSellerForm />;
}

export default function BecomeSellerPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-50 px-4 py-16">
          <p className="py-10 text-center text-slate-500">
            Loading seller application...
          </p>
        </main>
      }
    >
      <BecomeSellerContent />
    </Suspense>
  );
}
