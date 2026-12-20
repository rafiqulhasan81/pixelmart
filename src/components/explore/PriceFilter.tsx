
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

type PriceFilterProps = {
  initialSearch: string;
  initialCategory: string;
  initialMinPrice: string;
  initialMaxPrice: string;
};

export default function PriceFilter({
  initialMinPrice,
  initialMaxPrice,
}: PriceFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [minPrice, setMinPrice] = useState(initialMinPrice);
  const [maxPrice, setMaxPrice] = useState(initialMaxPrice);

  useEffect(() => {
    setMinPrice(initialMinPrice);
    setMaxPrice(initialMaxPrice);
  }, [initialMinPrice, initialMaxPrice]);

  const handlePriceFilter = () => {
    const params = new URLSearchParams(searchParams.toString());

    if (minPrice) {
      params.set("minPrice", minPrice);
    } else {
      params.delete("minPrice");
    }

    if (maxPrice) {
      params.set("maxPrice", maxPrice);
    } else {
      params.delete("maxPrice");
    }

    // Price পরিবর্তন হলে Page 1 থেকে শুরু হবে
    params.delete("page");

    const queryString = params.toString();

    router.push(
      queryString ? `/explore?${queryString}` : "/explore",
    );
  };

  const handleClearPrice = () => {
    setMinPrice("");
    setMaxPrice("");

    const params = new URLSearchParams(searchParams.toString());

    params.delete("minPrice");
    params.delete("maxPrice");

    // Price Clear করলেও Page 1 থেকে শুরু হবে
    params.delete("page");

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
