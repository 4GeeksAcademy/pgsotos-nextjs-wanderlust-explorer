const ExplorerSkeleton = () => (
  <div aria-hidden="true" className="flex animate-pulse flex-col gap-6">
    <div className="flex flex-col gap-4">
      <div className="h-[4.25rem] rounded-lg bg-slate-200" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="h-[4.25rem] rounded-lg bg-slate-200" />
        <div className="h-[4.25rem] rounded-lg bg-slate-200" />
      </div>
    </div>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }, (_, index) => (
        <div key={index} className="h-72 rounded-2xl bg-slate-200" />
      ))}
    </div>
  </div>
);

export default ExplorerSkeleton;
