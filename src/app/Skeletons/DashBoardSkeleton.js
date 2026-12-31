"use client";

export default function DashboardSkeleton() {
  return (
    <div className="animate-pulse space-y-5">
      <div className="border-b border-slate-200/80 pb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <div className="h-6 w-48 rounded-md bg-slate-200/80" />
          <div className="h-3.5 w-72 max-w-full rounded bg-slate-100" />
        </div>
        <div className="h-9 w-32 rounded-lg bg-slate-200/70" />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="rounded-xl border border-slate-200/80 bg-white p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="h-3 w-20 rounded bg-slate-100" />
              <div className="h-8 w-8 rounded-lg bg-slate-100" />
            </div>
            <div className="h-6 w-14 rounded bg-slate-200/80" />
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-slate-200/80 bg-white p-5 space-y-3">
          <div className="h-4 w-40 rounded bg-slate-200/80" />
          {[1, 2, 3, 4].map((row) => (
            <div key={row} className="h-12 rounded-lg bg-slate-50 border border-slate-100" />
          ))}
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 space-y-3">
          <div className="h-4 w-32 rounded bg-slate-200/80" />
          {[1, 2, 3].map((row) => (
            <div key={row} className="h-14 rounded-lg bg-slate-50 border border-slate-100" />
          ))}
        </div>
      </div>
    </div>
  );
}
