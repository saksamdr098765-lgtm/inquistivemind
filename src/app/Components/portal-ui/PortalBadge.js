"use client";

export default function PortalBadge({
  children,
  variant = "default",
  size = "md",
  dot = true,
  className = "",
}) {
  const variants = {
    approved: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    active: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    published: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    converted: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    accepted: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    live: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    pending: "bg-amber-50 text-amber-800 border-amber-200/80",
    open: "bg-amber-50 text-amber-800 border-amber-200/80",
    info_requested: "bg-amber-50 text-amber-800 border-amber-200/80",
    yellow: "bg-yellow-50 text-yellow-900 border-yellow-300/70",
    upcoming: "bg-sky-50 text-sky-700 border-sky-200/80",
    scheduled: "bg-sky-50 text-sky-700 border-sky-200/80",
    under_review: "bg-sky-50 text-sky-700 border-sky-200/80",
    contacted: "bg-sky-50 text-sky-700 border-sky-200/80",
    completed: "bg-slate-100 text-slate-700 border-slate-200",
    info: "bg-sky-50 text-sky-700 border-sky-200/80",
    shortlisted: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
    recommended: "bg-yellow-50 text-yellow-900 border-yellow-300/80",
    matched: "bg-teal-50 text-teal-700 border-teal-200/80",
    purple: "bg-slate-100 text-slate-700 border-slate-200",
    draft: "bg-slate-100 text-slate-600 border-slate-200",
    closed: "bg-slate-100 text-slate-600 border-slate-200",
    archived: "bg-slate-100 text-slate-500 border-slate-200",
    blocked: "bg-rose-50 text-rose-700 border-rose-200/80",
    rejected: "bg-rose-50 text-rose-700 border-rose-200/80",
    cancelled: "bg-rose-50 text-rose-700 border-rose-200/80",
    default: "bg-slate-100 text-slate-600 border-slate-200",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-[10px] font-medium",
    md: "px-2.5 py-0.5 text-[11px] font-medium",
    lg: "px-3 py-1 text-xs font-medium",
  };

  const rawText = typeof children === "string" ? children : "";
  const normalizedKey = rawText.toLowerCase().replace(/\s+/g, "_");
  const variantKey = typeof variant === "string" ? variant.toLowerCase().replace(/\s+/g, "_") : "default";

  const activeVariant =
    variants[variantKey] || variants[normalizedKey] || variants.default;

  const displayLabel =
    typeof children === "string" ? children.replace(/_/g, " ") : children;

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border capitalize leading-tight ${
        sizes[size] || sizes.md
      } ${activeVariant} ${className}`}
    >
      {dot && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-80" />}
      <span>{displayLabel}</span>
    </span>
  );
}
