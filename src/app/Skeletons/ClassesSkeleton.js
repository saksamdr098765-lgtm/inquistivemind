export function ClassLinksSkeleton() {
  return (
    <div className="animate-pulse space-y-3">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="rounded-xl border border-slate-200/80 bg-white p-4 space-y-3"
        >
          <div className="flex gap-2">
            <div className="h-5 w-16 rounded-full bg-slate-100" />
            <div className="h-5 w-20 rounded-full bg-slate-100" />
          </div>
          <div className="h-4 w-1/2 rounded bg-slate-200/80" />
          <div className="h-3 w-1/3 rounded bg-slate-100" />
          <div className="h-9 w-36 rounded-lg bg-slate-100" />
        </div>
      ))}
    </div>
  );
}
