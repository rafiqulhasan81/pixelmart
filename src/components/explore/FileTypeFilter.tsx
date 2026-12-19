
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type FileTypeFilterProps = {
  initialSearch: string;
  initialCategory: string;
  initialMinPrice: string;
  initialMaxPrice: string;
  initialRating: string;
  initialFileType: string;
};

const fileTypes = ["FIG", "PSD", "HTML", "ZIP", "AI"];

export default function FileTypeFilter({
  initialSearch,
  initialCategory,
  initialMinPrice,
  initialMaxPrice,
  initialRating,
  initialFileType,
}: FileTypeFilterProps) {
  const router = useRouter();

  const [fileType, setFileType] = useState(initialFileType);

  const handleFileTypeChange = (value: string) => {
    setFileType(value);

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

    if (initialRating) {
      params.set("rating", initialRating);
    }

    if (value) {
      params.set("fileType", value);
    }

    const queryString = params.toString();

    router.push(
      queryString ? `/explore?${queryString}` : "/explore",
    );
  };

  return (
    <div className="space-y-3 text-sm text-slate-600">
      {fileTypes.map((type) => (
        <button
          key={type}
          type="button"
          onClick={() =>
            handleFileTypeChange(
              fileType === type ? "" : type,
            )
          }
          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition ${
            fileType === type
              ? "bg-violet-100 font-semibold text-primary"
              : "hover:bg-slate-100 hover:text-primary"
          }`}
        >
          <span>{type}</span>

          {fileType === type && "✓"}
        </button>
      ))}
    </div>
  );
}
