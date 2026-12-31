"use client";

import PortalButton from "./PortalButton";

export default function PortalEmptyState({
  icon: Icon,
  title = "No data found",
  description = "There are no items to display right now.",
  action,
  actionText,
  onAction,
  className = "",
}) {
  return (
    <div
      className={`rounded-xl border border-dashed border-slate-200 bg-white px-6 py-10 text-center ${className}`}
    >
      {Icon && (
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500">
          <Icon className="h-5 w-5" />
        </div>
      )}
      <h3 className="mt-3.5 text-sm font-semibold text-slate-900">{title}</h3>
      <p className="mx-auto mt-1 max-w-sm text-xs text-slate-500 leading-relaxed">
        {description}
      </p>
      {action ? (
        <div className="mt-4 flex justify-center">{action}</div>
      ) : (
        actionText &&
        onAction && (
          <div className="mt-4">
            <PortalButton size="sm" onClick={onAction}>
              {actionText}
            </PortalButton>
          </div>
        )
      )}
    </div>
  );
}
