
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

type Review = {
  _id: string;
  buyerId: string;
  reviewerName: string;
  productId: string;
  productTitle: string;
  sellerId: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
};

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState("");

  const fetchReviews = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/reviews`,
        {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        }
      );

      if (response.status === 401) {
        window.location.href = "/login";
        return;
      }

      if (response.status === 403) {
        window.location.href = "/unauthorized";
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load reviews");
      }

      setReviews(data.reviews || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading reviews."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleDelete = async (reviewId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setDeletingId(reviewId);
      setError("");
      setSuccessMessage("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/reviews/admin/${reviewId}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      if (response.status === 401) {
        window.location.href = "/login";
        return;
      }

      if (response.status === 403) {
        window.location.href = "/unauthorized";
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete review");
      }

      setReviews((previousReviews) =>
        previousReviews.filter((review) => review._id !== reviewId)
      );

      setSuccessMessage(
        data.message || "Review deleted successfully."
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while deleting the review."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <section className="min-w-0 flex-1">
      <div className="mb-8">
        <Link
          href="/dashboard/admin"
          className="text-sm text-foreground/60 transition hover:text-primary"
        >
          ← Back to Dashboard
        </Link>

        <div className="mt-5">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Manage Reviews
          </h1>

          <p className="mt-2 text-sm text-foreground/60">
            View and manage customer reviews across PixelMart.
          </p>
        </div>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-foreground/60">
            Total Reviews
          </p>
          <p className="mt-2 text-3xl font-bold">
            {reviews.length}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-foreground/60">
            Average Rating
          </p>
          <p className="mt-2 text-3xl font-bold">
            {reviews.length
              ? (
                  reviews.reduce(
                    (total, review) => total + review.rating,
                    0
                  ) / reviews.length
                ).toFixed(1)
              : "0.0"}
            <span className="ml-2 text-lg text-amber-500">★</span>
          </p>
        </div>
      </div>

      {successMessage && (
        <div className="mb-5 rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-600">
          {successMessage}
        </div>
      )}

      {error && (
        <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">
              Customer Reviews
            </h2>
            <p className="mt-1 text-sm text-foreground/60">
              All submitted product reviews.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchReviews}
            disabled={loading}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>

        {loading ? (
          <div className="py-12 text-center text-sm text-foreground/60">
            Loading customer reviews...
          </div>
        ) : reviews.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-medium">No reviews found.</p>
            <p className="mt-2 text-sm text-foreground/60">
              Customer reviews will appear here after buyers submit them.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <article
                key={review._id}
                className="rounded-xl border border-border p-4 sm:p-5"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold">
                      {review.productTitle}
                    </h3>

                    <p className="mt-1 text-sm text-foreground/60">
                      Reviewed by: {review.reviewerName}
                    </p>

                    <div
                      className="mt-3 flex items-center gap-2"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      <span className="text-amber-500">
                        {"★".repeat(review.rating)}
                        <span className="text-foreground/20">
                          {"★".repeat(5 - review.rating)}
                        </span>
                      </span>

                      <span className="text-sm font-medium">
                        {review.rating}/5
                      </span>
                    </div>

                    <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-foreground/80">
                      {review.comment}
                    </p>

                    <p className="mt-3 text-xs text-foreground/50">
                      Reviewed on: {formatDate(review.createdAt)}
                      {review.updatedAt &&
                        new Date(review.updatedAt).getTime() >
                          new Date(review.createdAt).getTime() &&
                        " · Updated"}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-start">
                    <button
                      type="button"
                      onClick={() => handleDelete(review._id)}
                      disabled={deletingId === review._id}
                      className="rounded-lg border border-red-500/30 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {deletingId === review._id
                        ? "Deleting..."
                        : "Delete Review"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
