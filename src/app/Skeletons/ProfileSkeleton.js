"use client";

export default function ProfileSkeleton() {
  return (
    <div className="animate-pulse space-y-5">
      <div className="border-b border-slate-200/80 pb-4 space-y-2">
        <div className="h-6 w-48 rounded-md bg-slate-200/80" />
        <div className="h-3.5 w-72 max-w-full rounded bg-slate-100" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 space-y-4">
          <div className="mx-auto h-20 w-20 rounded-full bg-slate-100" />
          <div className="mx-auto h-4 w-36 rounded bg-slate-200/80" />
          <div className="mx-auto h-3 w-44 rounded bg-slate-100" />
          <div className="space-y-2 pt-2">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="h-9 rounded-lg bg-slate-50 border border-slate-100" />
            ))}
          </div>
        </div>

        <div className="space-y-5">
          {[1, 2].map((section) => (
            <div
              key={section}
              className="rounded-xl border border-slate-200/80 bg-white p-5 space-y-4"
            >
              <div className="space-y-1.5">
                <div className="h-4 w-44 rounded bg-slate-200/80" />
                <div className="h-3 w-64 max-w-full rounded bg-slate-100" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[1, 2, 3, 4].map((field) => (
                  <div key={field} className="h-10 rounded-lg bg-slate-50 border border-slate-100" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
