"use client";

import type { Experience } from "@/types/experience";

type Category = Experience["category"];

type FilterBarProps = {
  selectedCategory: Category | "All";
  onCategoryChange: (category: Category | "All") => void;
  destination: string;
  onDestinationChange: (destination: string) => void;
};

const categories: Array<Category | "All"> = [
  "All",
  "Adventure",
  "Culture",
  "Food",
  "Wellness",
  "Nature",
];

export default function FilterBar({
  selectedCategory,
  onCategoryChange,
  destination,
  onDestinationChange,
}: FilterBarProps) {
  return (
    <div className="grid gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm lg:grid-cols-[1fr_auto] lg:items-end">
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((category) => {
          const selected = category === selectedCategory;

          return (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 focus-visible:ring-offset-2 ${
                selected
                  ? "border-zinc-900 bg-zinc-900 text-white"
                  : "border-zinc-300 bg-white text-zinc-700 hover:border-zinc-500 hover:bg-zinc-50"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="w-full space-y-1.5 lg:w-72">
        <label htmlFor="destination-filter" className="text-sm font-medium text-zinc-700">
          Filter by destination
        </label>
        <input
          id="destination-filter"
          type="search"
          value={destination}
          onChange={(event) => onDestinationChange(event.target.value)}
          placeholder="Filtrar por ciudad o pais"
          className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-500 focus:border-zinc-900 focus-visible:ring-2 focus-visible:ring-zinc-900/25"
        />
      </div>
    </div>
  );
}
