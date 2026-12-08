const ExperienceDetailSkeleton = () => (
  <div role="status" aria-label="Loading experience" className="flex animate-pulse flex-col gap-6">
    <div className="aspect-[3/2] w-full rounded-2xl bg-slate-200" />
    <div className="h-6 w-24 rounded-full bg-slate-200" />
    <div className="h-10 w-3/4 rounded bg-slate-200" />
    <div className="h-4 w-1/2 rounded bg-slate-200" />
    <div className="h-24 w-full max-w-prose rounded bg-slate-200" />
  </div>
);

export default ExperienceDetailSkeleton;
