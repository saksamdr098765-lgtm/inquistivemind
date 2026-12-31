import { Lock } from "lucide-react";

export default function CommingSoon({
  badgeText = "Coming Soon",
  title,
  message = "This capability is planned for an upcoming release.",
  icon: Icon = Lock,
  fullPage = false,
}) {
  const content = (
    <div className="flex max-w-sm flex-col items-center gap-2 text-center px-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-xs">
        <Icon className="h-4 w-4" />
      </div>
      <span className="inline-flex items-center rounded-full border border-yellow-300/80 bg-yellow-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-yellow-900">
        {badgeText}
      </span>
      {title && (
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      )}
      <p className="text-xs text-slate-500 leading-relaxed">{message}</p>
    </div>
  );

  if (fullPage) {
    return (
      <div className="flex min-h-[320px] items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 py-10">
        {content}
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-white/80 backdrop-blur-[2px] p-4">
      {content}
    </div>
  );
}
