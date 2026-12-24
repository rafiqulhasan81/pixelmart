
import { connection } from "next/server";
import Link from "next/link";

type PaymentSuccessPageProps = {
  searchParams: Promise<{
    orderId?: string;
  }>;
};

export default async function PaymentSuccessPage({
  searchParams,
}: PaymentSuccessPageProps) {
  await connection();

  const { orderId } = await searchParams;

  return (
    <main className="min-h-screen bg-[#08080d] px-4 py-20 text-white">
      <div className="mx-auto max-w-xl rounded-2xl border border-green-500/20 bg-[#12121a] p-8 text-center shadow-xl">

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10 text-4xl text-green-400">
          ✓
        </div>

        <h1 className="mb-3 text-3xl font-bold">
          Payment Successful!
        </h1>

        <p className="mb-8 text-gray-400">
          Your payment has been received.
          Thank you for purchasing from PixelMart.
        </p>

        <div className="mb-8 rounded-xl bg-[#08080d] p-5 text-left">
          <p className="mb-2 text-sm text-gray-400">
            Order ID
          </p>

          <p className="break-all font-medium text-white">
            {orderId || "Not available"}
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-gray-800 pt-4">
            <span className="text-gray-400">
              Payment Status
            </span>

            <span className="font-semibold text-green-400">
              Paid
            </span>
          </div>
        </div>

        <Link
          href="/dashboard/buyer"
          className="block w-full rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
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
