"use client";

export default function PortalSkeleton({ type = "card", count = 1 }) {
  const items = Array.from({ length: count });

  if (type === "stat") {
    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {items.map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-xl border border-slate-200/80 bg-white p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="h-3 w-20 rounded bg-slate-100" />
              <div className="h-8 w-8 rounded-lg bg-slate-100" />
            </div>
            <div className="h-6 w-14 rounded bg-slate-200/80" />
          </div>
        ))}
      </div>
    );
  }

  if (type === "table") {
    return (
      <div className="animate-pulse overflow-hidden rounded-xl border border-slate-200/80 bg-white">
        <div className="h-10 border-b border-slate-100 bg-slate-50" />
        <div className="divide-y divide-slate-100">
          {items.map((_, i) => (
            <div key={i} className="flex items-center gap-4 px-4 py-3.5">
              <div className="h-8 w-8 shrink-0 rounded-full bg-slate-100" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3.5 w-1/3 rounded bg-slate-200/80" />
                <div className="h-3 w-1/4 rounded bg-slate-100" />
              </div>
              <div className="h-5 w-16 rounded-full bg-slate-100" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "profile") {
    return (
      <div className="animate-pulse space-y-5">
        <div className="border-b border-slate-200/80 pb-4 space-y-2">
          <div className="h-3 w-28 rounded bg-slate-100" />
          <div className="h-7 w-52 rounded bg-slate-200/80" />
          <div className="h-4 w-72 max-w-full rounded bg-slate-100" />
        </div>

        <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
          <div className="h-72 rounded-xl border border-slate-200/80 bg-white p-5 space-y-4">
            <div className="mx-auto h-20 w-20 rounded-full bg-slate-100" />
            <div className="mx-auto h-4 w-32 rounded bg-slate-200/80" />
            <div className="space-y-2 pt-2">
              <div className="h-8 rounded-lg bg-slate-50" />
              <div className="h-8 rounded-lg bg-slate-50" />
            </div>
          </div>
          <div className="space-y-5">
            <div className="h-52 rounded-xl border border-slate-200/80 bg-white p-5 space-y-3">
              <div className="h-4 w-40 rounded bg-slate-200/80" />
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="h-10 rounded-lg bg-slate-50" />
                <div className="h-10 rounded-lg bg-slate-50" />
                <div className="h-10 rounded-lg bg-slate-50" />
                <div className="h-10 rounded-lg bg-slate-50" />
              </div>
            </div>
            <div className="h-44 rounded-xl border border-slate-200/80 bg-white p-5" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((_, i) => (
        <div
          key={i}
          className="animate-pulse rounded-xl border border-slate-200/80 bg-white p-5 space-y-3"
        >
          <div className="h-4 w-2/3 rounded bg-slate-200/80" />
          <div className="h-3 w-full rounded bg-slate-100" />
          <div className="h-3 w-4/5 rounded bg-slate-100" />
          <div className="h-9 w-full rounded-lg bg-slate-100 pt-1" />
        </div>
      ))}
    </div>
  );
}
