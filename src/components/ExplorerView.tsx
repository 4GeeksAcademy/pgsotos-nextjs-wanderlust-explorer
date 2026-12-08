"use client";

import { useRef } from "react";
import { useFavorites } from "@/hooks/useFavorites";
import { useFilters } from "@/hooks/useFilters";
import ExperienceGrid from "@/components/ExperienceGrid";
import FilterBar from "@/components/FilterBar";
import SearchBar from "@/components/SearchBar";

const ExplorerView = () => {
  const {
    term,
    setTerm,
    category,
    destination,
    destinationOptions,
    results,
    setCategory,
    setDestination,
    clear,
  } = useFilters();
  const { isFavorite, toggleFavorite } = useFavorites();
  const searchRef = useRef<HTMLInputElement>(null);

  // The "Clear filters" button unmounts, so hand focus to the search input.
  const clearAndFocus = () => {
    clear();
    searchRef.current?.focus();
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <SearchBar ref={searchRef} value={term} onChange={setTerm} />
        <FilterBar
          category={category}
          destination={destination}
          destinationOptions={destinationOptions}
          onCategoryChange={setCategory}
          onDestinationChange={setDestination}
        />
      </div>
      <p role="status" className="text-sm text-slate-600">
        {results.length} {results.length === 1 ? "experience" : "experiences"}
      </p>
      <ExperienceGrid
        experiences={results}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
        onClearFilters={clearAndFocus}
      />
    </div>
  );
};

export default ExplorerView;
