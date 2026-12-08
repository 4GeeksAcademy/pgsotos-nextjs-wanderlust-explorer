import { createContext } from "react";

export type FavoritesContextValue = {
  favoriteIds: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
};

export const FavoritesContext = createContext<FavoritesContextValue | null>(
  null,
);
