
"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

function PaymentContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePayment = async () => {
    if (!orderId) {
      setError("Order ID is missing.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/payments/initiate`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            orderId,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to initiate payment."
        );
      }

      if (!data.gatewayUrl) {
        throw new Error("Payment gateway URL was not received.");
      }

      // Redirect customer to SSLCommerz
      window.location.assign(data.gatewayUrl);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );

      setLoading(false);
    }
  };

  if (!orderId) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mb-4 text-4xl">⚠️</div>

          <h1 className="text-2xl font-bold text-slate-900">
            Order Not Found
          </h1>

          <p className="mt-3 text-slate-600">
            We could not find your order information. Please return
            to Explore and try again.
          </p>

          <Link
            href="/explore"
            className="mt-6 inline-block rounded-lg bg-indigo-900 px-6 py-3 font-semibold text-white transition hover:bg-indigo-800"
          >
            Explore Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[70vh] bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-3xl">
              💳
            </div>

            <h1 className="mt-5 text-2xl font-bold text-slate-900">
              Complete Your Payment
            </h1>

            <p className="mt-2 text-slate-600">
              Your order has been created. Complete your payment
              securely using SSLCommerz.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm font-medium text-slate-500">
              Order ID
            </p>

            <p className="mt-2 break-all font-mono text-sm text-slate-900">
              {orderId}
            </p>

            <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
              <span className="text-sm text-slate-600">
                Payment Status
              </span>

              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                Awaiting Payment
              </span>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-indigo-100 bg-indigo-50 p-5">
            <h2 className="font-semibold text-indigo-950">
              Secure Payment with SSLCommerz
            </h2>

            <p className="mt-2 text-sm leading-6 text-indigo-900">
              You will be redirected to the SSLCommerz secure
              payment gateway to complete your transaction.
            </p>
          </div>

          {error && (
            <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={handlePayment}
            disabled={loading}
            className="mt-8 w-full rounded-xl bg-indigo-900 px-6 py-4 font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Connecting to SSLCommerz..."
              : "Pay with SSLCommerz"}
          </button>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/explore"
              className="flex-1 rounded-lg border border-slate-300 px-5 py-3 text-center font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Continue Exploring
            </Link>

            <Link
              href="/dashboard/buyer"
              className="flex-1 rounded-lg border border-slate-300 px-5 py-3 text-center font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              My Dashboard
            </Link>
          </div>

          <p className="mt-6 text-center text-xs text-slate-500">
            Powered by SSLCommerz Sandbox Payment Gateway.
          </p>
        </div>
      </div>
    </main>
  );
}

export default function PaymentPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center">
          <p className="text-slate-600">
            Loading payment information...
          </p>
        </div>
      }
    >
      <PaymentContent />
    </Suspense>
  );
}
