
import { connection } from "next/server";
import ScrollReveal from "./ScrollReveal";

type CustomerReview = {
  _id: string;
  reviewerName: string;
  reviewerImage?: string;
  productTitle: string;
  rating: number;
  comment: string;
  createdAt: string;
};

type ReviewsApiResponse = {
  success: boolean;
  totalReviews: number;
  reviews: CustomerReview[];
};

async function getCustomerReviews(): Promise<CustomerReview[]> {
  await connection();

  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  try {
    const response = await fetch(
      `${apiUrl.replace(/\/$/, "")}/api/reviews/featured`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch customer reviews.");
    }

    const data: ReviewsApiResponse = await response.json();

    if (!data.success || !Array.isArray(data.reviews)) {
      return [];
    }

    return data.reviews;
  } catch (error) {
    console.error("Customer Reviews Fetch Error:", error);
    return [];
  }
}

export default async function CustomerReviews() {
  const customerReviews = await getCustomerReviews();

  return (
    <section className="w-full bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <ScrollReveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-accent">
            Customer Stories
          </span>

          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            What Our Customers Say
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Discover how digital creators and buyers are making the
            most of their experience with PixelMart.
          </p>
        </ScrollReveal>

        {/* Review Cards */}
        {customerReviews.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {customerReviews.map((review, index) => (
              <ScrollReveal
                key={review._id}
                delay={index * 0.2}
                hover
              >
                <article className="h-full rounded-2xl border border-border bg-card p-6 transition duration-300 hover:shadow-xl">
                  {/* Rating */}
                  <div className="mb-5 flex gap-1 text-lg text-amber-500">
                    {Array.from({ length: 5 }, (_, index) => (
                      <span key={index}>
                        {index < review.rating ? "★" : "☆"}
                      </span>
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="min-h-28 text-sm leading-7 text-slate-600">
                    “{review.comment}”
                  </p>

                  {/* Product Name */}
                  <p className="mt-4 text-xs text-slate-500">
                    Product: {review.productTitle}
                  </p>

                  {/* Customer Information */}
                  <div className="mt-5 flex items-center gap-3 border-t border-border pt-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-violet-100 text-lg font-bold text-violet-700">
                      {review.reviewerImage ? (
                        <img
                          src={review.reviewerImage}
                          alt={review.reviewerName || "Customer"}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        review.reviewerName?.charAt(0).toUpperCase() || "C"
                      )}
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-foreground">
                        {review.reviewerName}
                      </h3>

                      <p className="text-xs text-slate-500">
                        Verified Customer
                      </p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-card px-6 py-12 text-center">
            <div className="mb-4 text-4xl">⭐</div>

            <h3 className="text-xl font-bold text-foreground">
              No Customer Reviews Yet
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
              Customer reviews will appear here as buyers share
              their experiences with PixelMart.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
