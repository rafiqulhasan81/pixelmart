
import Link from "next/link";

export default function PaymentFailedPage() {
  return (
    <main className="min-h-screen bg-[#08080d] px-4 py-20 text-white">
      <div className="mx-auto max-w-xl rounded-2xl border border-red-500/20 bg-[#12121a] p-8 text-center shadow-xl">

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10 text-4xl text-red-400">
          ✕
        </div>

        <h1 className="mb-3 text-3xl font-bold">
          Payment Failed!
        </h1>

        <p className="mb-8 text-gray-400">
          Unfortunately, your payment could not be completed.
          Please try again or choose another payment method.
        </p>

        <div className="mb-8 rounded-xl bg-[#08080d] p-5">
          <p className="text-sm text-gray-400">
            Payment Status
          </p>

          <p className="mt-2 font-semibold text-red-400">
            Failed
          </p>
        </div>

        <Link
          href="/dashboard/buyer"
          className="block w-full rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
        >
          Go to My Dashboard
        </Link>

        <Link
          href="/explore"
          className="mt-4 inline-block text-sm text-gray-400 transition hover:text-white"
        >
          Continue Exploring
        </Link>
      </div>
    </main>
  );
}
