
import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-background px-4 py-16">
      <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
        <h1 className="text-6xl font-bold text-primary">
          403
        </h1>

        <h2 className="mt-4 text-2xl font-bold">
          Access Denied
        </h2>

        <p className="mt-3 text-foreground/60">
          You do not have permission to access this page.
          Please contact the administrator if you believe
          this is a mistake.
        </p>

        <Link
          href="/"
          className="mt-7 inline-block rounded-lg bg-primary px-6 py-3 font-semibold text-white transition hover:opacity-90"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
