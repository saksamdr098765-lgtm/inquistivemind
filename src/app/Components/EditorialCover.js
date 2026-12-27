import { useId } from "react";
import { FiBookOpen } from "react-icons/fi";

export default function EditorialCover({
  title,
  eyebrow,
  variant = "card",
  className = "",
}) {
  const patternId = useId();
  const isHero = variant === "hero";

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex flex-col justify-center bg-gradient-to-br from-amber-50 via-white to-yellow-100/70 text-slate-900 select-none ${
        isHero
          ? "min-h-[200px] sm:min-h-[240px] p-6 sm:p-10 rounded-2xl border border-amber-200/80"
          : "min-h-[140px] p-4 sm:p-5"
      } ${className}`}
    >
      {/* Subtle geometric SVG background */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full text-amber-400/20"
        viewBox="0 0 400 250"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern
            id={patternId}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              stroke="currentColor"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="400" height="250" fill={`url(#${patternId})`} />
        <circle cx="345" cy="48" r="78" fill="currentColor" opacity="0.35" />
        <circle cx="52" cy="215" r="56" fill="currentColor" opacity="0.2" />
      </svg>

      {/* Accent top bar */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-300"
      />

      <div className="relative z-10 flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 self-start rounded-full border border-amber-200/90 bg-white/90 px-2.5 py-1 shadow-2xs">
          <FiBookOpen className="text-amber-700 shrink-0 text-xs" />
          <span
            className={`font-bold uppercase tracking-wider text-amber-900 ${
              isHero ? "text-[11px] sm:text-xs" : "text-[10px]"
            }`}
          >
            {eyebrow || "Inquisitive Mind Academy"}
          </span>
        </div>

        <p
          className={`font-extrabold tracking-tight text-slate-900 leading-snug ${
            isHero
              ? "text-xl sm:text-2xl lg:text-3xl line-clamp-3 max-w-3xl"
              : "text-xs sm:text-sm line-clamp-2"
          }`}
        >
          {title}
        </p>

        <span
          className={`font-medium text-slate-500 ${
            isHero ? "text-xs sm:text-sm" : "text-[11px]"
          }`}
        >
          Inquisitive Mind Academy
        </span>
      </div>
    </div>
  );
}
