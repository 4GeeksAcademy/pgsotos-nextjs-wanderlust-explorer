"use client";

import { useFavorites } from "@/hooks/useFavorites";

const FavoritesSummary = () => {
  const { favoriteIds } = useFavorites();

  return (
    <section
      aria-labelledby="favorites-summary-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2
        id="favorites-summary-heading"
        className="text-sm font-medium text-slate-500"
      >
        Saved favorites
      </h2>
      <p className="mt-2 text-4xl font-bold text-indigo-700">
        <span>{favoriteIds.length}</span>
      </p>
      <p className="mt-1 text-sm text-slate-500">
        Experiences you marked with a heart this session.
      </p>
    </section>
  );
};

export default FavoritesSummary;
