"use client";

import { motion } from "framer-motion";

export default function MobileSegmentedControl({
  options = [],
  value,
  onChange,
  layoutId = "mobile-seg-pill",
  className = "",
}) {
  return (
    <div
      role="tablist"
      className={`grid auto-cols-fr grid-flow-col rounded-xl bg-slate-100/90 p-1 ${className}`}
    >
      {options.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange?.(opt.id)}
            className={`relative flex min-h-[38px] min-w-0 items-center justify-center gap-1 rounded-lg px-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/70 ${
              active ? "text-slate-950 font-semibold" : "text-slate-600"
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-lg bg-white shadow-[0_1px_2px_rgba(15,23,42,0.08)]"
              />
            )}
            <span className="relative z-10 truncate">{opt.label}</span>
            {opt.count !== undefined && opt.count !== null && (
              <span
                className={`relative z-10 shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums leading-none ${
                  active
                    ? "bg-yellow-100 text-yellow-900"
                    : "bg-slate-200/80 text-slate-600"
                }`}
              >
                {opt.count > 99 ? "99+" : opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
