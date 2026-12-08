"use client";

import { useContext } from "react";
import {
  FavoritesContext,
  type FavoritesContextValue,
} from "@/context/favoritesContext";

export const useFavorites = (): FavoritesContextValue => {
  const value = useContext(FavoritesContext);
  if (value === null) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return value;
};
