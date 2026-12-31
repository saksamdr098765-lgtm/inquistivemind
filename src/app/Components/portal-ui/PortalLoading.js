"use client";

import { usePathname } from "next/navigation";

export default function PortalLoading({ type, title, subtitle }) {
  const pathname = usePathname();

  const isAdmin = type === "admin" || (!type && pathname?.startsWith("/admin-panel"));
  const isTeacher = type === "teacher" || (!type && pathname?.startsWith("/teacher-profile"));
  const isStudent = type === "student" || (!type && pathname?.startsWith("/student-profile"));

  let displayTitle = title;
  let displaySubtitle = subtitle;
  let label = "Portal";

  if (isAdmin) {
    displayTitle = displayTitle || "Loading Admin Console";
    displaySubtitle = displaySubtitle || "Preparing academy records and controls.";
    label = "Admin";
  } else if (isTeacher) {
    displayTitle = displayTitle || "Loading Teacher Hub";
    displaySubtitle = displaySubtitle || "Preparing your batches, classes, and roster.";
    label = "Faculty";
  } else if (isStudent) {
    displayTitle = displayTitle || "Loading Student Hub";
    displaySubtitle = displaySubtitle || "Preparing your courses, batches, and notes.";
    label = "Student";
  } else {
    displayTitle = displayTitle || "Loading Workspace";
    displaySubtitle = displaySubtitle || "Please wait a moment.";
    label = "Inquisitive Mind Academy";
  }

  return (
    <div className="flex min-h-[70vh] w-full items-center justify-center bg-[#F8FAFC] px-4 py-12">
      <div className="flex max-w-xs flex-col items-center text-center">
        <div className="relative flex h-12 w-12 items-center justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-2 border-slate-200 border-t-yellow-500" />
          <img
            src="/icon1.webp"
            alt=""
            className="absolute h-6 w-6 rounded object-contain"
          />
        </div>
        <p className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-yellow-700">
          {label}
        </p>
        <h3 className="mt-1 text-sm font-semibold text-slate-900">{displayTitle}</h3>
        <p className="mt-0.5 text-xs text-slate-500">{displaySubtitle}</p>
      </div>
    </div>
  );
}
