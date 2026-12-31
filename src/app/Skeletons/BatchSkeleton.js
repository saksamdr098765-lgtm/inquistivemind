"use client";

export default function BatchesSkeleton() {
  return (
    <div className="animate-pulse space-y-5">
      <div className="border-b border-slate-200/80 pb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <div className="h-6 w-44 rounded-md bg-slate-200/80" />
          <div className="h-3.5 w-64 max-w-full rounded bg-slate-100" />
        </div>
        <div className="h-9 w-36 rounded-lg bg-slate-200/70" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <BatchCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

export function BatchCardSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200/80 bg-white p-5 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 space-y-2">
          <div className="h-4 w-40 rounded bg-slate-200/80" />
          <div className="h-3 w-28 rounded bg-slate-100" />
        </div>
        <div className="h-5 w-16 rounded-full bg-slate-100" />
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <div className="h-14 rounded-lg bg-slate-50 border border-slate-100" />
        <div className="h-14 rounded-lg bg-slate-50 border border-slate-100" />
      </div>
      <div className="h-16 rounded-lg bg-slate-50 border border-slate-100" />
      <div className="h-9 rounded-lg bg-slate-100" />
    </div>
  );
}
