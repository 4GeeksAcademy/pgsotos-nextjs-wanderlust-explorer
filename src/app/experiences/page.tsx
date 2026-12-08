import type { Metadata } from "next";
import { Suspense } from "react";
import ExplorerSkeleton from "@/components/ExplorerSkeleton";
import ExplorerView from "@/components/ExplorerView";

export const metadata: Metadata = {
  title: "Explore experiences | Wanderlust Explorer",
};

const ExperiencesPage = () => (
  <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 md:px-6">
    <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
      Explore experiences
    </h1>
    <Suspense fallback={<ExplorerSkeleton />}>
      <ExplorerView />
    </Suspense>
  </main>
);

export default ExperiencesPage;
