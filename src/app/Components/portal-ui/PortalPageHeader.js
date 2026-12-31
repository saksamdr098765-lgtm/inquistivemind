"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PortalPageHeader({
  title,
  description,
  breadcrumbs = [],
  actions,
  meta,
  className = "",
}) {
  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200/80 pb-4 ${className}`}
    >
      <div className="min-w-0 space-y-1">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-slate-500">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1 min-w-0">
                  {idx > 0 && <ChevronRight className="h-3 w-3 shrink-0 text-slate-300" />}
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="truncate font-medium text-slate-500 transition-colors hover:text-slate-900"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="truncate font-medium text-slate-700">{crumb.label}</span>
                  )}
                </span>
              );
            })}
          </nav>
        )}

        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 leading-tight">
            {title}
          </h1>
          {meta}
        </div>

        {description && (
          <p className="max-w-2xl text-xs sm:text-sm text-slate-500 leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex flex-wrap items-center gap-2 shrink-0 w-full sm:w-auto">
          {actions}
        </div>
      )}
    </div>
  );
}
