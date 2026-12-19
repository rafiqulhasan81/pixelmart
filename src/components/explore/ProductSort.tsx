
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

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
  initialSearch,
  initialCategory,
  initialMinPrice,
  initialMaxPrice,
  initialRating,
  initialFileType,
  initialSort,
}: ProductSortProps) {
  const router = useRouter();

  const [sort, setSort] = useState(initialSort || "popular");

  // URL পরিবর্তন হলে selected sorting option আপডেট হবে
  useEffect(() => {
    setSort(initialSort || "popular");
  }, [initialSort]);

  const handleSortChange = (value: string) => {
    setSort(value);

    const params = new URLSearchParams();

    if (initialSearch) params.set("search", initialSearch);
    if (initialCategory) params.set("category", initialCategory);
    if (initialMinPrice) params.set("minPrice", initialMinPrice);
    if (initialMaxPrice) params.set("maxPrice", initialMaxPrice);
    if (initialRating) params.set("rating", initialRating);
    if (initialFileType) params.set("fileType", initialFileType);

    if (value) params.set("sort", value);

    router.push(`/explore?${params.toString()}`);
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
