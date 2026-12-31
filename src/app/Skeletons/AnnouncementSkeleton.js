export function AnnouncementsSkeleton() {
  return (
    <div className="animate-pulse space-y-3">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="flex gap-3 rounded-xl border border-slate-200/80 bg-white p-4"
        >
          <div className="h-10 w-10 shrink-0 rounded-lg bg-slate-100" />
          <div className="flex-1 space-y-2">
            <div className="h-3.5 w-28 rounded bg-slate-100" />
            <div className="h-4 w-2/3 rounded bg-slate-200/80" />
            <div className="h-3 w-full rounded bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
}
