"use client";

import { forwardRef, useId } from "react";

const PortalTextArea = forwardRef(function PortalTextArea(
  {
    label,
    error,
    helperText,
    rows = 4,
    className = "",
    containerClassName = "",
    required = false,
    id,
    ...props
  },
  ref
) {
  const autoId = useId();
  const textareaId = id || props.name || autoId;

  return (
    <div className={`flex flex-col gap-1.5 min-w-0 ${containerClassName}`}>
      {label && (
        <label
          htmlFor={textareaId}
          className="text-xs font-medium text-slate-700"
        >
          {label}
          {required && <span className="ml-0.5 text-rose-500">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        id={textareaId}
        rows={rows}
        aria-invalid={error ? "true" : undefined}
        className={`w-full rounded-lg border bg-white px-3 py-2.5 text-base sm:text-[13px] text-slate-900 placeholder:text-slate-400 outline-none transition-colors duration-150 ${
          error
            ? "border-rose-300 bg-rose-50/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
            : "border-slate-200 hover:border-slate-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-400/30"
        } ${className}`}
        {...props}
      />
      {error && (
        <p className="text-xs font-medium text-rose-600">{error}</p>
      )}
      {!error && helperText && (
        <p className="text-[11px] text-slate-500 leading-snug">{helperText}</p>
      )}
    </div>
  );
});

export default PortalTextArea;
