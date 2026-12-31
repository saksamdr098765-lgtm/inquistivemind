"use client";

export default function CoursesSkeleton() {
  return (
    <div className="animate-pulse space-y-5">
      <div className="border-b border-slate-200/80 pb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <div className="h-6 w-44 rounded-md bg-slate-200/80" />
          <div className="h-3.5 w-64 max-w-full rounded bg-slate-100" />
        </div>
        <div className="h-9 w-36 rounded-lg bg-slate-200/70" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <CourseCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

export function CourseCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white flex flex-col">
      <div className="h-36 animate-pulse bg-slate-100 shrink-0" />
      <div className="space-y-3 p-4 flex-1">
        <div className="h-4 w-3/4 rounded bg-slate-200/80 animate-pulse" />
        <div className="h-3 w-full rounded bg-slate-100 animate-pulse" />
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="h-12 rounded-lg bg-slate-50 border border-slate-100" />
          <div className="h-12 rounded-lg bg-slate-50 border border-slate-100" />
        </div>
        <div className="h-9 rounded-lg bg-slate-100" />
      </div>
    </div>
  );
}
