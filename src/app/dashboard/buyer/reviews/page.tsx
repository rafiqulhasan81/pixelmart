
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Purchase = {
  _id: string;
  productId: string;
  productTitle: string;
  sellerName: string;
  price: number;
  currency: string;
  status: string;
  paymentStatus: string;
};

type Review = {
  _id: string;
  buyerId: string;
  productId: string;
  productTitle: string;
  reviewerName: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function BuyerReviewsPage() {
  const router = useRouter();

  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [selectedProductId, setSelectedProductId] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editRating, setEditRating] = useState(5);
  const [editComment, setEditComment] = useState("");

  // Purchase এবং Review History Fetch
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [purchaseResponse, reviewResponse] = await Promise.all([
        fetch(`${API_URL}/api/orders/my-purchases`, {
          method: "GET",
          credentials: "include",
        }),

        fetch(`${API_URL}/api/reviews/my-reviews`, {
          method: "GET",
          credentials: "include",
        }),
      ]);

      if (
        purchaseResponse.status === 401 ||
        reviewResponse.status === 401
      ) {
        router.replace("/login");
        return;
      }

      if (
        purchaseResponse.status === 403 ||
        reviewResponse.status === 403
      ) {
        router.replace("/unauthorized");
        return;
      }

      const purchaseData = await purchaseResponse.json();
      const reviewData = await reviewResponse.json();

      if (!purchaseResponse.ok) {
        throw new Error(
          purchaseData.message || "Failed to load purchases."
        );
      }

      if (!reviewResponse.ok) {
        throw new Error(
          reviewData.message || "Failed to load reviews."
        );
      }

      setPurchases(
        Array.isArray(purchaseData.purchases)
          ? purchaseData.purchases
          : []
      );

      setReviews(
        Array.isArray(reviewData.reviews)
          ? reviewData.reviews
          : []
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // যেসব পণ্য কেনা হয়েছে এবং Review দেওয়া হয়নি
  const reviewedProductIds = new Set(
    reviews.map((review) => review.productId)
  );

  const eligiblePurchases = purchases.filter(
    (purchase) =>
      purchase.paymentStatus === "paid" &&
      purchase.status === "completed" &&
      !reviewedProductIds.has(purchase.productId)
  );

  // নতুন Review Submit
  const handleSubmitReview = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!selectedProductId) {
      setError("Please select a product.");
      return;
    }

    if (!comment.trim()) {
      setError("Please write your review.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      const response = await fetch(`${API_URL}/api/reviews`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: selectedProductId,
          rating,
          comment: comment.trim(),
        }),
      });

      const data = await response.json();

      if (response.status === 401) {
        router.replace("/login");
        return;
      }

      if (response.status === 403) {
        throw new Error(
          data.message || "You are not allowed to review this product."
        );
      }

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit review.");
      }

      setSuccess("Your review has been submitted successfully!");
      setSelectedProductId("");
      setRating(5);
      setComment("");

      await fetchData();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to submit review."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Edit Form চালু
  const handleStartEdit = (review: Review) => {
    setEditingId(review._id);
    setEditRating(review.rating);
    setEditComment(review.comment);
    setError("");
    setSuccess("");
  };

  // Review Update
  const handleUpdateReview = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!editingId) return;

    if (!editComment.trim()) {
      setError("Please write your review.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/api/reviews/${editingId}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            rating: editRating,
            comment: editComment.trim(),
          }),
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        router.replace("/login");
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Failed to update review.");
      }

      setSuccess("Review updated successfully!");
      setEditingId(null);
      setEditComment("");

      await fetchData();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to update review."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Review Delete
  const handleDeleteReview = async (reviewId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(reviewId);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/api/reviews/${reviewId}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        router.replace("/login");
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete review.");
      }

      setSuccess("Review deleted successfully!");
      await fetchData();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to delete review."
      );
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto flex min-h-96 max-w-6xl items-center justify-center">
          <p className="text-slate-600">Loading your reviews...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">

        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              My Reviews
            </h1>

            <p className="mt-2 text-slate-600">
              Share your experience and manage your product reviews.
            </p>
          </div>

          <Link
            href="/dashboard/buyer"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-6 rounded-lg bg-green-50 p-4 text-sm text-green-700">
            {success}
          </div>
        )}

        {/* Create Review Section */}
        <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">
            Write a Review
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            You can review products after completing your purchase.
          </p>

          {eligiblePurchases.length === 0 ? (
            <div className="mt-5 rounded-xl bg-slate-50 p-5 text-center">
              <p className="font-medium text-slate-700">
                No products available for review.
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Purchase a product and complete its payment to write a review.
              </p>

              <Link
                href="/explore"
                className="mt-4 inline-block rounded-lg bg-indigo-700 px-5 py-2.5 font-semibold text-white transition hover:bg-indigo-800"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmitReview} className="mt-6 space-y-5">

              {/* Product Selection */}
              <div>
                <label
                  htmlFor="productId"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Select Product
                </label>

                <select
                  id="productId"
                  value={selectedProductId}
                  onChange={(event) =>
                    setSelectedProductId(event.target.value)
                  }
                  required
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                >
                  <option value="">Choose a purchased product</option>

                  {eligiblePurchases.map((purchase) => (
                    <option
                      key={purchase.productId}
                      value={purchase.productId}
                    >
                      {purchase.productTitle}
                    </option>
                  ))}
                </select>
              </div>

              {/* Star Rating */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Your Rating
                </label>

                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} out of 5`}
                      className={`text-3xl transition ${
                        star <= rating
                          ? "text-amber-400"
                          : "text-slate-300"
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              {/* Review Comment */}
              <div>
                <label
                  htmlFor="reviewComment"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Your Review
                </label>

                <textarea
                  id="reviewComment"
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  placeholder="Share your experience with this product..."
                  rows={4}
                  maxLength={1000}
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-800 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                />

                <p className="mt-1 text-right text-xs text-slate-500">
                  {comment.length}/1000 characters
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-indigo-700 px-6 py-3 font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          )}
        </section>

        {/* My Review History */}
        <section>
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-slate-900">
              Your Review History
            </h2>

            <p className="mt-1 text-sm text-slate-600">
              Reviews you have submitted for purchased products.
            </p>
          </div>

          {reviews.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
              <h3 className="text-lg font-bold text-slate-900">
                No Reviews Yet
              </h3>

              <p className="mt-2 text-slate-600">
                Your submitted reviews will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {reviews.map((review) => (
                <article
                  key={review._id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  {editingId === review._id ? (
                    <form
                      onSubmit={handleUpdateReview}
                      className="space-y-5"
                    >
                      <h3 className="text-lg font-bold text-slate-900">
                        Edit Your Review
                      </h3>

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                          Rating
                        </label>

                        <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setEditRating(star)}
                              aria-label={`Rate ${star} out of 5`}
                              className={`text-3xl ${
                                star <= editRating
                                  ? "text-amber-400"
                                  : "text-slate-300"
                              }`}
                            >
                              ★
                            </button>
                          ))}
                        </div>
                      </div>

                      <textarea
                        value={editComment}
                        onChange={(event) =>
                          setEditComment(event.target.value)
                        }
                        rows={4}
                        maxLength={1000}
                        required
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-800 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                      />

                      <div className="flex flex-wrap gap-3">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="rounded-lg bg-indigo-700 px-5 py-2.5 font-semibold text-white hover:bg-indigo-800 disabled:opacity-50"
                        >
                          {submitting ? "Saving..." : "Save Changes"}
                        </button>

                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="rounded-lg border border-slate-300 px-5 py-2.5 font-semibold text-slate-700 hover:bg-slate-100"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className="flex flex-col justify-between gap-4 sm:flex-row">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">
                            {review.productTitle}
                          </h3>

                          <div className="mt-2 flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <span
                                key={star}
                                className={
                                  star <= review.rating
                                    ? "text-amber-400"
                                    : "text-slate-300"
                                }
                              >
                                ★
                              </span>
                            ))}

                            <span className="ml-2 text-sm text-slate-500">
                              {review.rating}/5
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-start gap-2">
                          <button
                            type="button"
                            onClick={() => handleStartEdit(review)}
                            className="rounded-lg border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteReview(review._id)}
                            disabled={deletingId === review._id}
                            className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-50"
                          >
                            {deletingId === review._id
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                        </div>
                      </div>

                      <p className="mt-4 whitespace-pre-wrap leading-7 text-slate-700">
                        {review.comment}
                      </p>

                      <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                        Reviewed on:{" "}
                        {new Date(review.createdAt).toLocaleDateString()}
                        {review.updatedAt !== review.createdAt &&
                          " · Updated"}
                      </p>
                    </>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
