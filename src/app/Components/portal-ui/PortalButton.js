"use client";

export default function PortalButton({
  children,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconPosition = "left",
  isLoading = false,
  disabled = false,
  className = "",
  type = "button",
  onClick,
  ...props
}) {
  const variants = {
    primary:
      "bg-yellow-400 text-slate-950 border border-yellow-500/40 hover:bg-yellow-300 active:bg-yellow-400 shadow-[0_1px_2px_rgba(15,23,42,0.06)] font-semibold",
    secondary:
      "bg-slate-900 text-white border border-slate-900 hover:bg-slate-800 active:bg-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.06)] font-medium",
    outline:
      "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300 font-medium",
    yellowOutline:
      "bg-yellow-50/80 text-yellow-900 border border-yellow-300/80 hover:bg-yellow-100 font-medium",
    orangeOutline:
      "bg-yellow-50/80 text-yellow-900 border border-yellow-300/80 hover:bg-yellow-100 font-medium",
    danger:
      "bg-rose-600 text-white border border-rose-600 hover:bg-rose-700 font-medium shadow-[0_1px_2px_rgba(15,23,42,0.06)]",
    dangerOutline:
      "bg-white text-rose-600 border border-rose-200 hover:bg-rose-50 hover:border-rose-300 font-medium",
    ghost:
      "bg-transparent text-slate-600 border border-transparent hover:bg-slate-100 hover:text-slate-900 font-medium",
  };

  const sizes = {
    sm: "min-h-[38px] sm:min-h-[34px] px-3 py-1.5 text-xs rounded-lg gap-1.5",
    md: "min-h-[42px] sm:min-h-[38px] px-4 py-2 text-[13px] rounded-lg gap-2",
    lg: "min-h-[46px] px-5 py-2.5 text-sm rounded-lg gap-2",
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`inline-flex items-center justify-center whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/70 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.99] cursor-pointer ${
        sizes[size] || sizes.md
      } ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {isLoading ? (
        <svg
          className="h-3.5 w-3.5 animate-spin text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      ) : (
        Icon && iconPosition === "left" && <Icon className="h-3.5 w-3.5 shrink-0" />
      )}
      <span>{children}</span>
      {!isLoading && Icon && iconPosition === "right" && <Icon className="h-3.5 w-3.5 shrink-0" />}
    </button>
  );
}
