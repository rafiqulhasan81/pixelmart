
"use client";

import { useState } from "react";

export default function BecomeSellerPage() {
  const [experience, setExperience] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!experience.trim() || !reason.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/seller-applications`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            experience,
            reason,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Application submission failed.");
      }

      setMessage(
        "Your seller application has been submitted successfully! It is now pending admin approval."
      );

      setExperience("");
      setReason("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
            Become a Creator
          </span>

          <h1 className="mt-5 text-3xl font-bold text-slate-900 md:text-4xl">
            Start Selling on PixelMart
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-slate-600">
            Share your creativity with the world. Apply to become a seller
            and start earning by selling your digital products.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <h2 className="text-xl font-bold text-slate-900">
            Seller Application Form
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Tell us about yourself and why you want to join PixelMart.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label
                htmlFor="experience"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Your Experience
              </label>

              <textarea
                id="experience"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                placeholder="Tell us about your digital product creation or selling experience..."
                rows={4}
                maxLength={2000}
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label
                htmlFor="reason"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Why do you want to become a seller?
              </label>

              <textarea
                id="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Explain why you want to sell your products on PixelMart..."
                rows={5}
                maxLength={2000}
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
                {error}
              </div>
            )}

            {message && (
              <div className="rounded-lg bg-green-50 p-4 text-sm text-green-700">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-indigo-700 px-6 py-3.5 font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Submitting..." : "Submit Application"}
            </button>

            <p className="text-center text-xs text-slate-500">
              Your application will be reviewed by the PixelMart admin team.
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}
