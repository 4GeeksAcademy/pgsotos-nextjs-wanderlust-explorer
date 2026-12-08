import Link from "next/link";

const FavoritesEmpty = () => (
  <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-300 px-4 py-16 text-center">
    <p className="text-lg font-medium text-slate-800">
      You have no favorites yet
    </p>
    <p className="text-sm text-slate-600">
      Tap the heart on any experience to save it here.
    </p>
    <Link
      href="/experiences"
      className="inline-flex min-h-11 items-center rounded-full bg-indigo-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
    >
      Explore experiences
    </Link>
  </div>
);

export default FavoritesEmpty;
