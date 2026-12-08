import type { Metadata } from "next";
import FavoritesView from "@/components/FavoritesView";

export const metadata: Metadata = {
  title: "Your favorites | Wanderlust Explorer",
};

const FavoritesPage = () => (
  <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 md:px-6">
    <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
      Your favorites
    </h1>
    <FavoritesView />
  </main>
);

export default FavoritesPage;
