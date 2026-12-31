"use client";

import { forwardRef, useId } from "react";
import { ChevronDown } from "lucide-react";

const Select = forwardRef(function Select(
  {
    label,
    icon,
    options = [],
    error,
    className = "",
    placeholder = "Select an option",
    required = false,
    id,
    ...props
  },
  ref
) {
  const autoId = useId();
  const selectId = id || props.name || autoId;

  return (
    <div className={`flex flex-col gap-1.5 min-w-0 ${className}`}>
      {label && (
        <label htmlFor={selectId} className="text-xs font-medium text-slate-700">
          {label}
          {required && <span className="ml-0.5 text-rose-500">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {icon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 z-10 text-slate-400 text-sm"
          >
            {icon}
          </span>
        )}

        <select
          ref={ref}
          id={selectId}
          aria-invalid={error ? "true" : undefined}
          {...props}
          className={`w-full min-h-[42px] sm:min-h-[38px] appearance-none rounded-lg border bg-white py-2 pl-3 pr-9 text-base sm:text-[13px] text-slate-900 outline-none transition-colors duration-150 cursor-pointer disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500 ${
            icon ? "pl-9" : ""
          } ${
            error
              ? "border-rose-300 bg-rose-50/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
              : "border-slate-200 hover:border-slate-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-400/30"
          }`}
        >
          {placeholder && <option value="">{placeholder}</option>}

          {options.map((option) => (
            <option
              key={typeof option === "object" ? option.value : option}
              value={typeof option === "object" ? option.value : option}
            >
              {typeof option === "object" ? option.label : option}
            </option>
          ))}
        </select>

        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 h-4 w-4 text-slate-400"
        />
      </div>

      {error && (
        <p className="text-xs font-medium text-rose-600">
          {typeof error === "string" ? error : error?.message}
        </p>
      )}
    </div>
  );
});

export default Select;
