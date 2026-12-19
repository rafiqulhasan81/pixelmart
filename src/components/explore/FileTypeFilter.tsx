
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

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
  initialFileType,
}: FileTypeFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [fileType, setFileType] = useState(initialFileType);

  // URL পরিবর্তন হলে File Type আপডেট করবে
  useEffect(() => {
    setFileType(initialFileType);
  }, [initialFileType]);

  const handleFileTypeChange = (value: string) => {
    setFileType(value);

    // বর্তমান URL-এর সব Query Parameter কপি করবে
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set("fileType", value);
    } else {
      params.delete("fileType");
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
