"use client";

import { forwardRef, useId } from "react";
import { ChevronDown } from "lucide-react";

const PortalSelect = forwardRef(function PortalSelect(
  {
    label,
    error,
    helperText,
    icon: Icon,
    options = [],
    children,
    className = "",
    containerClassName = "",
    required = false,
    isLoading = false,
    id,
    ...props
  },
  ref
) {
  const autoId = useId();
  const selectId = id || props.name || autoId;

  return (
    <div className={`flex flex-col gap-1.5 min-w-0 ${containerClassName}`}>
      {label && (
        <label
          htmlFor={selectId}
          className="text-xs font-medium text-slate-700"
        >
          {label}
          {required && <span className="ml-0.5 text-rose-500">*</span>}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 z-10 text-slate-400"
          >
            <Icon className="h-4 w-4" />
          </span>
        )}
        <select
          ref={ref}
          id={selectId}
          disabled={isLoading || props.disabled}
          aria-invalid={error ? "true" : undefined}
          className={`w-full min-h-[42px] sm:min-h-[38px] appearance-none rounded-lg border bg-white py-2 pl-3 pr-9 text-base sm:text-[13px] text-slate-900 outline-none transition-colors duration-150 cursor-pointer disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500 ${
            Icon ? "pl-9" : ""
          } ${
            error
              ? "border-rose-300 bg-rose-50/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
              : "border-slate-200 hover:border-slate-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-400/30"
          } ${className}`}
          {...props}
        >
          {children
            ? children
            : options.map((opt) => (
                <option
                  key={typeof opt === "object" ? opt.value : opt}
                  value={typeof opt === "object" ? opt.value : opt}
                >
                  {typeof opt === "object" ? opt.label : opt}
                </option>
              ))}
        </select>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 flex items-center justify-center text-slate-400"
        >
          {isLoading ? (
            <svg
              className="h-3.5 w-3.5 animate-spin text-yellow-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3.5"
              />
              <path
                className="opacity-80"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </span>
      </div>
      {error && (
        <p className="text-xs font-medium text-rose-600">{error}</p>
      )}
      {!error && helperText && (
        <p className="text-[11px] text-slate-500 leading-snug">{helperText}</p>
      )}
    </div>
  );
});

export default PortalSelect;
