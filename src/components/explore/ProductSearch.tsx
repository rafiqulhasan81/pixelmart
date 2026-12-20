
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

type ProductSearchProps = {
  initialSearch: string;
};

export default function ProductSearch({
  initialSearch,
}: ProductSearchProps) {
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = searchQuery.trim();

    const params = new URLSearchParams(searchParams.toString());

    if (query) {
      params.set("search", query);
    } else {
      params.delete("search");
    }

    // নতুন Search করলে প্রথম পৃষ্ঠা থেকে শুরু হবে
    params.delete("page");

    const queryString = params.toString();

    router.push(queryString ? `/explore?${queryString}` : "/explore");
  };

  return (
    <form onSubmit={handleSearch} className="flex w-full max-w-2xl gap-3">
      <input
        type="text"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        placeholder="Search by product, creator, software..."
        className="min-w-0 flex-1 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
      />

      <button
        type="submit"
        className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent"
      >
        Search
      </button>
    </form>
  );
}
