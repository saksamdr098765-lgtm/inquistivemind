"use client";

import { forwardRef, useId } from "react";

const TextArea = forwardRef(function TextArea(
  { label, error, rows = 4, placeholder, required = false, className = "", id, ...props },
  ref
) {
  const autoId = useId();
  const textareaId = id || props.name || autoId;

  return (
    <div className={`flex flex-col gap-1.5 min-w-0 ${className}`}>
      {label && (
        <label htmlFor={textareaId} className="text-xs font-medium text-slate-700">
          {label}
          {required && <span className="ml-0.5 text-rose-500">*</span>}
        </label>
      )}

      <textarea
        ref={ref}
        id={textareaId}
        {...props}
        rows={rows}
        placeholder={placeholder}
        aria-invalid={error ? "true" : undefined}
        className={`w-full rounded-lg border bg-white px-3 py-2.5 text-base sm:text-[13px] text-slate-900 placeholder:text-slate-400 outline-none transition-colors duration-150 ${
          error
            ? "border-rose-300 bg-rose-50/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
            : "border-slate-200 hover:border-slate-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-400/30"
        }`}
      />

      {error && (
        <p className="text-xs font-medium text-rose-600">
          {typeof error === "string" ? error : error?.message}
        </p>
      )}
    </div>
  );
});

export default TextArea;
