"use client";

import { useFavorites } from "@/hooks/useFavorites";
import FavoriteButton from "@/components/FavoriteButton";

type ExperienceActionsProps = {
  id: string;
  title: string;
};

const ExperienceActions = ({ id, title }: ExperienceActionsProps) => {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <FavoriteButton
      id={id}
      title={title}
      isFavorite={isFavorite(id)}
      onToggleFavorite={toggleFavorite}
    />
  );
};

export default ExperienceActions;
