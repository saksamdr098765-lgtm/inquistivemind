"use client";

import { forwardRef, useId } from "react";

const PortalInput = forwardRef(function PortalInput(
  {
    label,
    error,
    helperText,
    icon: Icon,
    className = "",
    containerClassName = "",
    type = "text",
    required = false,
    isLoading = false,
    id,
    ...props
  },
  ref
) {
  const autoId = useId();
  const inputId = id || props.name || autoId;

  return (
    <div className={`flex flex-col gap-1.5 min-w-0 ${containerClassName}`}>
      {label && (
        <label
          htmlFor={inputId}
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
        <input
          ref={ref}
          id={inputId}
          type={type}
          aria-invalid={error ? "true" : undefined}
          className={`w-full min-h-[42px] sm:min-h-[38px] rounded-lg border bg-white px-3 py-2 text-base sm:text-[13px] text-slate-900 placeholder:text-slate-400 outline-none transition-colors duration-150 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500 ${
            Icon ? "pl-9" : ""
          } ${isLoading ? "pr-9 border-yellow-400" : ""} ${
            error
              ? "border-rose-300 bg-rose-50/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
              : "border-slate-200 hover:border-slate-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-400/30"
          } ${className}`}
          {...props}
        />
        {isLoading && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 flex items-center justify-center"
          >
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
          </span>
        )}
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

export default PortalInput;
