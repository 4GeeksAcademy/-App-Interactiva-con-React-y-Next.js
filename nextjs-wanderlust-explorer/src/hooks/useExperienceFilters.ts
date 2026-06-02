"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { experiences } from "@/data/experiences";
import type { Experience } from "@/types/experience";

type Category = Experience["category"];

const validCategories: Category[] = [
  "Adventure",
  "Culture",
  "Food",
  "Wellness",
  "Nature",
];

function getInitialCategory(rawCategory: string | null): Category | "All" {
  if (!rawCategory) {
    return "All";
  }

  return validCategories.includes(rawCategory as Category)
    ? (rawCategory as Category)
    : "All";
}

export function useExperienceFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const category = getInitialCategory(searchParams.get("category"));
  const destination = searchParams.get("destination") ?? "";

  const updateUrl = useCallback(
    (next: { search: string; category: Category | "All"; destination: string }) => {
      const params = new URLSearchParams();

      if (next.search.trim()) {
        params.set("search", next.search.trim());
      }

      if (next.category !== "All") {
        params.set("category", next.category);
      }

      if (next.destination.trim()) {
        params.set("destination", next.destination.trim());
      }

      const queryString = params.toString();
      const href = queryString ? `${pathname}?${queryString}` : pathname;
      router.replace(href, { scroll: false });
    },
    [pathname, router],
  );

  const applyFilters = useCallback(
    (
      nextPartial: Partial<{
        search: string;
        category: Category | "All";
        destination: string;
      }>,
    ) => {
      const next = {
        search,
        category,
        destination,
        ...nextPartial,
      };

      updateUrl(next);
    },
    [category, destination, search, updateUrl],
  );

  const filteredExperiences = useMemo(() => {
    return experiences.filter((experience) => {
      const searchMatches = search.trim()
        ? (() => {
            try {
              return new RegExp(search.trim(), "i").test(experience.title);
            } catch {
              return experience.title
                .toLowerCase()
                .includes(search.trim().toLowerCase());
            }
          })()
        : true;

      const categoryMatches = category === "All" || experience.category === category;

      const destinationMatches = destination.trim()
        ? experience.destination
            .toLowerCase()
            .includes(destination.trim().toLowerCase())
        : true;

      return searchMatches && categoryMatches && destinationMatches;
    });
  }, [search, category, destination]);

  return {
    search,
    category,
    destination,
    filteredExperiences,
    setSearch: (value: string) => applyFilters({ search: value }),
    setCategory: (value: Category | "All") => applyFilters({ category: value }),
    setDestination: (value: string) => applyFilters({ destination: value }),
  };
}
