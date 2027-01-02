"use client";

import { useEffect, useRef } from "react";

export default function PortalTabs({ tabs = [], activeTab, onChange, className = "" }) {
  const listRef = useRef(null);

  useEffect(() => {
    const activeEl = listRef.current?.querySelector('[aria-selected="true"]');
    if (activeEl && typeof activeEl.scrollIntoView === "function") {
      activeEl.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
    }
  }, [activeTab]);

  return (
    <div
      ref={listRef}
      role="tablist"
      className={`flex items-center gap-1 overflow-x-auto border-b border-slate-200/80 no-scrollbar ${className}`}
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-3.5 py-2.5 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-yellow-400/60 cursor-pointer ${
              isActive
                ? "border-yellow-500 font-semibold text-slate-950"
                : "border-transparent font-medium text-slate-500 hover:border-slate-300 hover:text-slate-800"
            }`}
          >
            {Icon && (
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isActive ? "text-yellow-600" : "text-slate-400"
                }`}
              />
            )}
            <span>{tab.label}</span>
            {tab.count !== undefined && tab.count !== null && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums ${
                  isActive
                    ? "bg-yellow-100 text-yellow-900"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {tab.count}
              </span>
            )}
            {tab.badge}
          </button>
        );
      })}
    </div>
  );
}
