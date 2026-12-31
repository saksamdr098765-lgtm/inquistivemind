"use client";

export default function PortalCard({
  children,
  className = "",
  header,
  description,
  action,
  hoverable = false,
  padding = "p-4 sm:p-5",
  noPadding = false,
  ...props
}) {
  const resolvedPadding = noPadding ? "" : padding;
  const hasHeader = Boolean(header || description || action);

  return (
    <div
      className={`rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-150 ${
        hoverable ? "hover:border-slate-300 hover:shadow-[0_4px_12px_rgba(15,23,42,0.06)]" : ""
      } ${resolvedPadding} ${className}`}
      {...props}
    >
      {hasHeader && (
        <div
          className={`flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-3.5 mb-4 ${
            noPadding ? "px-4 pt-4 sm:px-5 sm:pt-5" : ""
          }`}
        >
          <div className="min-w-0 flex-1">
            {typeof header === "string" ? (
              <h2 className="text-sm sm:text-[15px] font-semibold text-slate-900 tracking-tight leading-snug">
                {header}
              </h2>
            ) : (
              header
            )}
            {description && (
              <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">{description}</p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
}
