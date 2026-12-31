"use client";

import { forwardRef, useId } from "react";

const Input = forwardRef(function Input(
  { label, icon, error, helperText, className = "", required = false, id, ...props },
  ref
) {
  const autoId = useId();
  const inputId = id || props.name || autoId;

  return (
    <div className={`flex flex-col gap-1.5 min-w-0 ${className}`}>
      {label && (
        <label htmlFor={inputId} className="text-xs font-medium text-slate-700">
          {label}
          {required && <span className="ml-0.5 text-rose-500">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {icon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 text-slate-400 text-sm"
          >
            {icon}
          </span>
        )}

        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? "true" : undefined}
          {...props}
          className={`w-full min-h-[42px] sm:min-h-[38px] rounded-lg border bg-white px-3 py-2 text-base sm:text-[13px] text-slate-900 placeholder:text-slate-400 outline-none transition-colors duration-150 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500 ${
            icon ? "pl-9" : ""
          } ${
            error
              ? "border-rose-300 bg-rose-50/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
              : "border-slate-200 hover:border-slate-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-400/30"
          }`}
        />
      </div>

      {error && (
        <p className="text-xs font-medium text-rose-600">
          {typeof error === "string" ? error : error?.message}
        </p>
      )}
      {!error && helperText && (
        <p className="text-[11px] text-slate-500">{helperText}</p>
      )}
    </div>
  );
});

export default Input;
