
"use client";

import { useRouter, useSearchParams } from "next/navigation";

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
  const searchParams = useSearchParams();

  const handleCategoryChange = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (category) {
      params.set("category", category);
    } else {
      params.delete("category");
    }

    // Category পরিবর্তন হলে Page 1 থেকে শুরু হবে
    params.delete("page");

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
