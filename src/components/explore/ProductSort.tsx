
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

type ProductSortProps = {
  initialSearch: string;
  initialCategory: string;
  initialMinPrice: string;
  initialMaxPrice: string;
  initialRating: string;
  initialFileType: string;
  initialSort: string;
};

export default function ProductSort({
  initialSort,
}: ProductSortProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [sort, setSort] = useState(initialSort || "popular");

  useEffect(() => {
    setSort(initialSort || "popular");
  }, [initialSort]);

  const handleSortChange = (value: string) => {
    setSort(value);

    // বর্তমান URL-এর সব Query Parameter কপি করবে
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set("sort", value);
    } else {
      params.delete("sort");
    }

    // Sort পরিবর্তন হলে Page 1 থেকে শুরু হবে
    params.delete("page");

    const queryString = params.toString();

    router.push(
      queryString ? `/explore?${queryString}` : "/explore",
    );
  };

  return (
    <div className="flex items-center gap-3">
      <label
        htmlFor="product-sort"
        className="whitespace-nowrap text-sm font-medium text-foreground"
      >
        Sort by:
      </label>

      <select
        id="product-sort"
        value={sort}
        onChange={(event) => handleSortChange(event.target.value)}
        className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
      >
        <option value="popular">Most Popular</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="recent">Newest First</option>
        <option value="best-selling">Best Selling</option>
      </select>
    </div>
  );
}
