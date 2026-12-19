
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type PriceFilterProps = {
  initialSearch: string;
  initialCategory: string;
  initialMinPrice: string;
  initialMaxPrice: string;
};

export default function PriceFilter({
  initialSearch,
  initialCategory,
  initialMinPrice,
  initialMaxPrice,
}: PriceFilterProps) {
  const router = useRouter();

  const [minPrice, setMinPrice] = useState(initialMinPrice);
  const [maxPrice, setMaxPrice] = useState(initialMaxPrice);

  const handlePriceFilter = () => {
    const params = new URLSearchParams();

    if (initialSearch) {
      params.set("search", initialSearch);
    }

    if (initialCategory) {
      params.set("category", initialCategory);
    }

    if (minPrice) {
      params.set("minPrice", minPrice);
    }

    if (maxPrice) {
      params.set("maxPrice", maxPrice);
    }

    const queryString = params.toString();

    router.push(
      queryString ? `/explore?${queryString}` : "/explore",
    );
  };

  const handleClearPrice = () => {
    setMinPrice("");
    setMaxPrice("");

    const params = new URLSearchParams();

    if (initialSearch) {
      params.set("search", initialSearch);
    }

    if (initialCategory) {
      params.set("category", initialCategory);
    }

    const queryString = params.toString();

    router.push(
      queryString ? `/explore?${queryString}` : "/explore",
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <input
          type="number"
          min="0"
          value={minPrice}
          onChange={(event) => setMinPrice(event.target.value)}
          placeholder="Min"
          className="w-full min-w-0 rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-accent"
        />

        <span className="text-slate-400">-</span>

        <input
          type="number"
          min="0"
          value={maxPrice}
          onChange={(event) => setMaxPrice(event.target.value)}
          placeholder="Max"
          className="w-full min-w-0 rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-accent"
        />
      </div>

      <button
        type="button"
        onClick={handlePriceFilter}
        className="w-full rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent"
      >
        Apply Price
      </button>

      <button
        type="button"
        onClick={handleClearPrice}
        className="w-full text-sm font-medium text-slate-500 transition hover:text-primary"
      >
        Clear Price
      </button>
    </div>
  );
}
