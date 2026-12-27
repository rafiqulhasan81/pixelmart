import { Suspense } from "react";
import CreatorProfileContent from "./CreatorProfileContent";

type CreatorProfilePageProps = {
  params: Promise<{
    creatorId: string;
  }>;
};

export default function CreatorProfilePage({
  params,
}: CreatorProfilePageProps) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-background px-6">
          <p className="text-lg font-medium text-foreground">
            Loading creator profile...
          </p>
        </main>
      }
    >
      <CreatorProfileContent params={params} />
    </Suspense>
  );
}
