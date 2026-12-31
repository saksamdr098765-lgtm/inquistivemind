"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function PortalPagination({
  page = 1,
  totalPages = 1,
  totalItems,
  itemLabel = "records",
  hasPreviousPage,
  hasNextPage,
  onPageChange,
  className = "",
}) {
  if (!totalPages || totalPages <= 1) return null;

  const canPrev = hasPreviousPage !== undefined ? hasPreviousPage : page > 1;
  const canNext = hasNextPage !== undefined ? hasNextPage : page < totalPages;

  // Window up to 5 page numbers around current page
  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const end = Math.min(totalPages, start + 4);
  const pages = [];
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div
      className={`flex flex-col gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${className}`}
    >
      <p className="text-center text-xs text-slate-500 sm:text-left tabular-nums">
        Page <span className="font-semibold text-slate-900">{page}</span> of{" "}
        <span className="font-semibold text-slate-900">{totalPages}</span>
        {typeof totalItems === "number" && (
          <>
            {" "}
            <span className="text-slate-300">•</span>{" "}
            <span className="font-medium text-slate-700">{totalItems}</span> {itemLabel}
          </>
        )}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-1 sm:justify-end">
        <button
          type="button"
          disabled={!canPrev}
          onClick={() => onPageChange(page - 1)}
          className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span className="hidden xs:inline">Prev</span>
        </button>

        {pages.map((pageNum) => {
          const isCurrent = pageNum === page;
          return (
            <button
              key={pageNum}
              type="button"
              aria-current={isCurrent ? "page" : undefined}
              onClick={() => onPageChange(pageNum)}
              className={`h-9 min-w-[36px] rounded-lg px-2 text-xs tabular-nums transition-colors cursor-pointer ${
                isCurrent
                  ? "bg-yellow-400 font-semibold text-slate-950 border border-yellow-500/40"
                  : "border border-slate-200 bg-white font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              {pageNum}
            </button>
          );
        })}

        <button
          type="button"
          disabled={!canNext}
          onClick={() => onPageChange(page + 1)}
          className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        >
          <span className="hidden xs:inline">Next</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
