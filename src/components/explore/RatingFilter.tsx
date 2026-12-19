
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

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
  initialSearch,
  initialCategory,
  initialMinPrice,
  initialMaxPrice,
  initialRating,
}: RatingFilterProps) {
  const router = useRouter();

  const [rating, setRating] = useState(initialRating);

  const handleRatingChange = (value: string) => {
    setRating(value);

    const params = new URLSearchParams();

    if (initialSearch) {
      params.set("search", initialSearch);
    }

    if (initialCategory) {
      params.set("category", initialCategory);
    }

    if (initialMinPrice) {
      params.set("minPrice", initialMinPrice);
    }

    if (initialMaxPrice) {
      params.set("maxPrice", initialMaxPrice);
    }

    if (value) {
      params.set("rating", value);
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
