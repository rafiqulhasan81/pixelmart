"use client";

import { useRouter } from "next/navigation";

type ProductFiltersProps = {
  initialSearch: string;
  initialCategory: string;
};

const categories = [
  "UI Kits",
  "Templates",
  "Graphics",
  "Source Code",
  "E-books",
];

export default function ProductFilters({
  initialSearch,
  initialCategory,
}: ProductFiltersProps) {
  const router = useRouter();

  const handleCategoryChange = (category: string) => {
    const params = new URLSearchParams();

    // আগের Search keyword ধরে রাখবে
    if (initialSearch) {
      params.set("search", initialSearch);
    }

    // নতুন Category URL-এ যুক্ত করবে
    if (category) {
      params.set("category", category);
    }

    const queryString = params.toString();

    router.push(
      queryString ? `/explore?${queryString}` : "/explore",
    );
  };

  return (
    <div className="space-y-3 text-sm text-slate-600">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() =>
            handleCategoryChange(
              initialCategory === category ? "" : category,
            )
          }
          className={`block w-full rounded-lg px-3 py-2 text-left transition ${
            initialCategory === category
              ? "bg-violet-100 font-semibold text-primary"
              : "hover:bg-slate-100 hover:text-primary"
          }`}
        >
          {category}
          {initialCategory === category && " ✓"}
        </button>
      ))}
    </div>
  );
}