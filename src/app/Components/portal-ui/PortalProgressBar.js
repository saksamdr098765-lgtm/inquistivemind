"use client";

export default function PortalProgressBar({
  progress = 0,
  label,
  showPercentage = true,
  height = "h-2",
  color = "bg-yellow-400",
  className = "",
}) {
  const percentage = Math.min(100, Math.max(0, Math.round(progress)));
  const isGradient = typeof color === "string" && color.includes("from-");
  const fillClass = isGradient ? `bg-gradient-to-r ${color}` : color;

  return (
    <div className={`w-full ${className}`}>
      {(label || showPercentage) && (
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
          {label && <span className="font-medium text-slate-600">{label}</span>}
          {showPercentage && (
            <span className="font-semibold tabular-nums text-slate-900">
              {percentage}%
            </span>
          )}
        </div>
      )}
      <div className={`w-full overflow-hidden rounded-full bg-slate-100 ${height}`}>
        <div
          className={`h-full rounded-full transition-all duration-300 ${fillClass}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
