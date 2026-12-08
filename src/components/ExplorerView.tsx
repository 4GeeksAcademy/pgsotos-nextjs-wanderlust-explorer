"use client";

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

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <SearchBar value={term} onChange={setTerm} />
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
        onClearFilters={clear}
      />
    </div>
  );
};

export default ExplorerView;
