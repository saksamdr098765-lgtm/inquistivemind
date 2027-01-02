"use client";

import { useEffect, useRef, useState } from "react";
import { MoreVertical } from "lucide-react";

/**
 * Accessible, viewport-aware overflow menu for session and recurring cards.
 * Each item: { key, label, icon, onClick, destructive?, hidden?, disabled? }
 */
export default function SessionActionsMenu({
  items = [],
  ariaLabel = "More actions",
  buttonClassName = "",
}) {
  const [open, setOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const containerRef = useRef(null);
  const buttonRef = useRef(null);

  const visibleItems = items.filter((item) => item && !item.hidden);

  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  if (visibleItems.length === 0) return null;

  const toggleOpen = () => {
    if (!open && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const estimatedMenuHeight = visibleItems.length * 42 + 24;
      const spaceBelow = window.innerHeight - rect.bottom;
      setOpenUp(spaceBelow < estimatedMenuHeight && rect.top > estimatedMenuHeight);
    }
    setOpen((prev) => !prev);
  };

  const normalItems = visibleItems.filter((item) => !item.destructive);
  const destructiveItems = visibleItems.filter((item) => item.destructive);

  return (
    <div ref={containerRef} className="relative inline-flex shrink-0">
      <button
        ref={buttonRef}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={toggleOpen}
        className={`inline-flex h-[42px] w-[42px] sm:h-[34px] sm:w-[34px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/70 focus-visible:ring-offset-1 cursor-pointer ${buttonClassName}`}
      >
        <MoreVertical className="h-4 w-4 shrink-0" />
      </button>

      {open && (
        <div
          role="menu"
          className={`absolute right-0 z-40 min-w-[196px] rounded-xl border border-slate-200 bg-white py-1.5 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.12),0_4px_10px_-6px_rgba(15,23,42,0.08)] ${
            openUp ? "bottom-full mb-1.5" : "top-full mt-1.5"
          }`}
        >
          {normalItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  setOpen(false);
                  item.onClick?.();
                }}
                className="flex min-h-[42px] sm:min-h-[36px] w-full items-center gap-2.5 px-3.5 text-left text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950 focus-visible:bg-slate-50 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
              >
                {Icon && <Icon className="h-3.5 w-3.5 shrink-0 text-slate-400" />}
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}

          {normalItems.length > 0 && destructiveItems.length > 0 && (
            <div className="my-1 border-t border-slate-100" role="separator" />
          )}

          {destructiveItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  setOpen(false);
                  item.onClick?.();
                }}
                className="flex min-h-[42px] sm:min-h-[36px] w-full items-center gap-2.5 px-3.5 text-left text-xs font-medium text-rose-600 transition-colors hover:bg-rose-50 hover:text-rose-700 focus-visible:bg-rose-50 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
              >
                {Icon && <Icon className="h-3.5 w-3.5 shrink-0 text-rose-500" />}
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
