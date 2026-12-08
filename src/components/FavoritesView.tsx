"use client";

import { useFavorites } from "@/hooks/useFavorites";
import { getExperienceById } from "@/lib/getExperienceById";
import ExperienceList from "@/components/ExperienceList";
import FavoritesEmpty from "@/components/FavoritesEmpty";

const FavoritesView = () => {
  const { favoriteIds, isFavorite, toggleFavorite } = useFavorites();
  const favorites = favoriteIds.flatMap((id) => {
    const experience = getExperienceById(id);
    return experience ? [experience] : [];
  });

  return (
    <div className="flex flex-col gap-6">
      <p role="status" className="text-sm text-slate-600">
        {favorites.length} {favorites.length === 1 ? "favorite" : "favorites"}
      </p>
      {favorites.length === 0 ? (
        <FavoritesEmpty />
      ) : (
        <ExperienceList
          experiences={favorites}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
        />
      )}
    </div>
  );
};

export default FavoritesView;
