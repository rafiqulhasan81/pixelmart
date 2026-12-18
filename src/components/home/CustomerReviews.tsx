
import Image from "next/image";
import { customerReviews } from "@/data/customerReviews";

export default function CustomerReviews() {
  return (
    <section className="w-full bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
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
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {customerReviews.map((review) => (
            <article
              key={review.id}
              className="rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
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
                “{review.review}”
              </p>

              {/* Product Name */}
              <p className="mt-4 text-xs text-slate-500">
                Product: {review.product}
              </p>

              {/* Customer Information */}
              <div className="mt-5 flex items-center gap-3 border-t border-border pt-5">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    fill
                    unoptimized
                    sizes="44px"
                    className="object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-foreground">
                    {review.name}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {review.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
