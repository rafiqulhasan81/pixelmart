
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

type RatingFilterProps = {
  initialSearch: string;
  initialCategory: string;
  initialMinPrice: string;
  initialMaxPrice: string;
  initialRating: string;
};

const ratingOptions = [
  { label: "5 Stars", value: "5" },
  { label: "4+ Stars", value: "4" },
  { label: "3+ Stars", value: "3" },
];

export default function RatingFilter({
  initialRating,
}: RatingFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [rating, setRating] = useState(initialRating);

  // URL পরিবর্তন হলে Rating Selection আপডেট করবে
  useEffect(() => {
    setRating(initialRating);
  }, [initialRating]);

  const handleRatingChange = (value: string) => {
    setRating(value);

    // বর্তমান URL-এর সব Query Parameter কপি করবে
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set("rating", value);
    } else {
      params.delete("rating");
    }

    const queryString = params.toString();

    router.push(
      queryString ? `/explore?${queryString}` : "/explore",
    );
  };

  return (
    <div className="space-y-3 text-sm text-slate-600">
      {ratingOptions.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() =>
            handleRatingChange(
              rating === option.value ? "" : option.value,
            )
          }
          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition ${
            rating === option.value
              ? "bg-violet-100 font-semibold text-primary"
              : "hover:bg-slate-100 hover:text-primary"
          }`}
        >
          <span>
            {"★".repeat(Number(option.value))}
            {"☆".repeat(5 - Number(option.value))}
            {" "}
            {option.label}
          </span>

          {rating === option.value && "✓"}
        </button>
      ))}
    </div>
  );
}
