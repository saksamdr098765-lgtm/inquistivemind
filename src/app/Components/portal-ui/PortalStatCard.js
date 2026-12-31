"use client";

import Link from "next/link";

export default function PortalStatCard({
  title,
  value,
  icon,
  growth,
  badgeText,
  subtitle,
  href,
  colorScheme = "yellow",
}) {
  const schemes = {
    yellow: "bg-yellow-50 text-yellow-700 border-yellow-200/70",
    orange: "bg-amber-50 text-amber-700 border-amber-200/70",
    blue: "bg-sky-50 text-sky-700 border-sky-200/70",
    violet: "bg-slate-100 text-slate-700 border-slate-200/80",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
    rose: "bg-rose-50 text-rose-700 border-rose-200/70",
    slate: "bg-slate-100 text-slate-600 border-slate-200/80",
  };

  const iconStyle = schemes[colorScheme] || schemes.yellow;

  const content = (
    <div
      className={`group flex h-full flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-150 ${
        href ? "hover:border-yellow-300 hover:shadow-[0_4px_12px_rgba(15,23,42,0.05)]" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-medium text-slate-500 leading-snug">{title}</p>
        {icon && (
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-sm ${iconStyle}`}
          >
            {icon}
          </div>
        )}
      </div>

      <div className="mt-2.5 flex items-baseline justify-between gap-2">
        <p className="text-2xl font-semibold tracking-tight text-slate-900 tabular-nums leading-none">
          {value !== undefined && value !== null ? value : 0}
        </p>

        {(growth || badgeText) && (
          <span
            className={`inline-flex shrink-0 items-center rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
              growth
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                : "bg-slate-100 text-slate-600 border border-slate-200/60"
            }`}
          >
            {growth || badgeText}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="mt-1.5 truncate text-[11px] text-slate-400">{subtitle}</p>
      )}
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/60"
      >
        {content}
      </Link>
    );
  }

  return content;
}
