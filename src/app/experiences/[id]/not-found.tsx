import Link from "next/link";

const ExperienceNotFound = () => (
  <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center md:px-6">
    <h1 className="text-3xl font-bold tracking-tight text-slate-900">
      Experience not found
    </h1>
    <p className="text-base text-slate-600">
      We could not find the experience you are looking for. It may have been
      removed or the link is wrong.
    </p>
    <Link
      href="/experiences"
      className="inline-flex min-h-11 items-center rounded-full bg-indigo-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
    >
      Back to experiences
    </Link>
  </main>
);

export default ExperienceNotFound;
