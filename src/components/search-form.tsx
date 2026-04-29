"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { Search, Loader2 } from "lucide-react";
import type { Category } from "@/lib/types";

interface SearchFormProps {
  categories: Category[];
}

export function SearchForm({ categories }: SearchFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  function pushSearch(q: string, cat: string) {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (cat) params.set("category", cat);
    startTransition(() => {
      router.push(`/search?${params.toString()}`);
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    pushSearch(query, category);
  }

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (query.length >= 3) {
      debounceRef.current = setTimeout(() => {
        pushSearch(query, category);
      }, 400);
    }

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  function handleCategoryChange(newCategory: string) {
    setCategory(newCategory);
    pushSearch(query, newCategory);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
        <input
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-lg border border-neutral-700 bg-neutral-900 py-3 pl-10 pr-12 text-sm text-white placeholder:text-neutral-500 outline-none transition-colors focus:border-neutral-500"
        />
        {isPending && (
          <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-neutral-500" />
        )}
      </div>

      <div className="flex items-center gap-3">
        <label htmlFor="category" className="text-sm text-neutral-400">
          Category
        </label>
        <select
          id="category"
          value={category}
          onChange={(e) => handleCategoryChange(e.target.value)}
          className="rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm text-white outline-none transition-colors focus:border-neutral-500"
        >
          <option value="">All categories</option>
          {categories.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.name} ({cat.productCount})
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="ml-auto rounded-lg bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-neutral-200"
        >
          Search
        </button>
      </div>
    </form>
  );
}
