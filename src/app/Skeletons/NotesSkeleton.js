export function NotesSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-xl border border-slate-200/80 bg-white p-4 space-y-3"
          >
            <div className="flex gap-2">
              <div className="h-5 w-16 rounded-full bg-slate-100" />
              <div className="h-5 w-14 rounded-full bg-slate-100" />
            </div>
            <div className="h-4 w-3/4 rounded bg-slate-200/80" />
            <div className="h-3 w-full rounded bg-slate-100" />
            <div className="h-12 rounded-lg bg-slate-50 border border-slate-100" />
          </div>
        ))}
      </div>
    </div>
  );
}
