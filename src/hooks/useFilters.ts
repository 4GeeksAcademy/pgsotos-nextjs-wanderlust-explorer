"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { experiences } from "@/data/experiences";
import {
  filterExperiences,
  getDestinationOptions,
  isCategory,
  type DestinationOptions,
  type ExperienceFilters,
} from "@/lib/filterExperiences";
import { usePendingSearch } from "@/hooks/usePendingSearch";
import type { Experience } from "@/types/experience";

const SEARCH_DEBOUNCE_MS = 250;

const destinationOptions = getDestinationOptions(experiences);

export type UseFiltersResult = {
  term: string;
  setTerm: (term: string) => void;
  category: ExperienceFilters["category"];
  destination: string;
  destinationOptions: DestinationOptions;
  results: Experience[];
  setCategory: (category: ExperienceFilters["category"]) => void;
  setDestination: (destination: string) => void;
  clear: () => void;
};

export const useFilters = (): UseFiltersResult => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlSearch = searchParams.get("search") ?? "";
  const rawCategory = searchParams.get("category");
  const category = isCategory(rawCategory) ? rawCategory : "";
  const rawDestination = searchParams.get("destination");
  const destination =
    [...destinationOptions.countries, ...destinationOptions.cities].find(
      (option) => option === rawDestination,
    ) ?? "";

  // Local state keeps typing instant; the URL only receives the debounced value.
  const [term, setTerm] = useState(urlSearch);
  // Search values this hook wrote to the URL that have not landed yet.
  // The input follows the URL only for external changes (Back/Forward, links).
  const { markWritten } = usePendingSearch(urlSearch, setTerm);

  const replaceUrl = useCallback(
    (next: ExperienceFilters) => {
      const params = new URLSearchParams();
      if (next.search) params.set("search", next.search);
      if (next.category) params.set("category", next.category);
      if (next.destination) params.set("destination", next.destination);
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router],
  );

  // Push the debounced term to the URL, only when it differs from it.
  useEffect(() => {
    const search = term.trim();
    if (search === urlSearch.trim()) return;
    const timeoutId = setTimeout(() => {
      markWritten(search);
      replaceUrl({ search, category, destination });
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timeoutId);
  }, [term, urlSearch, category, destination, replaceUrl, markWritten]);

  const update = (patch: Partial<ExperienceFilters>) => {
    const next: ExperienceFilters = {
      search: term.trim(),
      category,
      destination,
      ...patch,
    };
    if (next.search !== urlSearch.trim()) markWritten(next.search);
    replaceUrl(next);
  };

  const clear = () => {
    setTerm("");
    update({ search: "", category: "", destination: "" });
  };

  const results = useMemo(
    () => filterExperiences(experiences, { search: urlSearch, category, destination }),
    [urlSearch, category, destination],
  );

  return {
    term,
    setTerm,
    category,
    destination,
    destinationOptions,
    results,
    setCategory: (value) => update({ category: value }),
    setDestination: (value) => update({ destination: value }),
    clear,
  };
};
