"use client";

import {
  Calendar,
  Clock,
  GraduationCap,
  Layers,
  Pause,
  Pencil,
  Play,
  RefreshCw,
  Repeat,
  User,
  Users,
  Video,
  XCircle,
} from "lucide-react";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import SessionActionsMenu from "@/app/Components/sessions/SessionActionsMenu";
import { formatPlatformLabel } from "@/Utils/formatSessionDate";

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function RecurringSchedulesList({
  schedules = [],
  onEdit,
  onPause,
  onResume,
  onGenerate,
  onCancel,
}) {
  return (
    <div className="space-y-3">
      {schedules.map((sched) => {
        const counts = sched.sessionCounts || {
          scheduled: 0,
          completed: 0,
          cancelled: 0,
        };
        const badgeVariant =
          sched.status === "active"
            ? "active"
            : sched.status === "paused"
              ? "pending"
              : "cancelled";
        const studentCount = (sched.students || []).length;

        const menuItems =
          sched.status !== "cancelled"
            ? [
                {
                  key: "extend",
                  label: "Extend window",
                  icon: RefreshCw,
                  hidden: sched.status !== "active" || !onGenerate,
                  onClick: () => onGenerate?.(sched._id),
                },
                {
                  key: "pause",
                  label: "Pause schedule",
                  icon: Pause,
                  hidden: sched.status !== "active" || !onPause,
                  onClick: () => onPause?.(sched._id),
                },
                {
                  key: "resume",
                  label: "Resume schedule",
                  icon: Play,
                  hidden: sched.status === "active" || !onResume,
                  onClick: () => onResume?.(sched._id),
                },
                {
                  key: "cancel",
                  label: "Cancel schedule",
                  icon: XCircle,
                  destructive: true,
                  hidden: !onCancel,
                  onClick: () => onCancel?.(sched),
                },
              ]
            : [];

        return (
          <article
            key={sched._id}
            className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors hover:border-slate-300 min-w-0"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-yellow-50 text-yellow-700 border border-yellow-200/80">
                    <Repeat className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="min-w-0 text-[15px] font-semibold text-slate-900 break-words">
                    {sched.title}
                  </h3>
                  <PortalBadge variant={badgeVariant} size="sm">
                    {sched.status}
                  </PortalBadge>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(sched.daysOfWeek || []).map((d) => (
                    <span
                      key={d}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                    >
                      {DAY_LABELS[d]}
                    </span>
                  ))}
                </div>
              </div>

              {sched.status !== "cancelled" && (
                <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                  {sched.status === "paused" && onResume && (
                    <PortalButton
                      variant="secondary"
                      size="sm"
                      icon={Play}
                      onClick={() => onResume(sched._id)}
                    >
                      Resume
                    </PortalButton>
                  )}
                  <PortalButton
                    variant="outline"
                    size="sm"
                    icon={Pencil}
                    onClick={() => onEdit?.(sched)}
                  >
                    Edit
                  </PortalButton>
                  <SessionActionsMenu
                    items={menuItems}
                    ariaLabel={`More actions for ${sched.title}`}
                  />
                </div>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span className="tabular-nums">
                  {sched.startTimeLocal} ({sched.durationMinutes}m · {sched.timezone})
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span className="tabular-nums">
                  {sched.startDate} → {sched.endDate || "Ongoing"}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Video className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                {formatPlatformLabel(sched.platform)}
              </span>
              {sched.teacher?.fullName && (
                <span className="inline-flex items-center gap-1.5 min-w-0">
                  <User className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span className="truncate font-medium text-slate-700">
                    {sched.teacher.fullName}
                  </span>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span className="tabular-nums">
                  {studentCount} {studentCount === 1 ? "student" : "students"}
                </span>
              </span>
              {sched.course?.title && (
                <span className="inline-flex items-center gap-1.5 text-slate-500 min-w-0">
                  <GraduationCap className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span className="truncate">{sched.course.title}</span>
                </span>
              )}
              {sched.batch?.name && (
                <span className="inline-flex items-center gap-1.5 text-slate-500 min-w-0">
                  <Layers className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span className="truncate">{sched.batch.name}</span>
                </span>
              )}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
              <span>
                <strong className="font-semibold text-slate-700 tabular-nums">
                  {counts.scheduled}
                </strong>{" "}
                scheduled
              </span>
              <span className="text-slate-300">·</span>
              <span>
                <strong className="font-semibold text-slate-700 tabular-nums">
                  {counts.completed}
                </strong>{" "}
                completed
              </span>
              <span className="text-slate-300">·</span>
              <span>
                <strong className="font-semibold text-slate-700 tabular-nums">
                  {counts.cancelled}
                </strong>{" "}
                cancelled
              </span>
              <span className="text-slate-300">·</span>
              <span>{sched.generationWindowDays || 30}d window</span>
            </div>

            {sched.status !== "cancelled" && (
              <div className="mt-3 flex sm:hidden items-center gap-2 border-t border-slate-100 pt-3">
                {sched.status === "paused" && onResume ? (
                  <PortalButton
                    variant="secondary"
                    size="md"
                    icon={Play}
                    className="flex-1 min-h-[42px]"
                    onClick={() => onResume(sched._id)}
                  >
                    Resume
                  </PortalButton>
                ) : (
                  <PortalButton
                    variant="outline"
                    size="md"
                    icon={Pencil}
                    className="flex-1 min-h-[42px]"
                    onClick={() => onEdit?.(sched)}
                  >
                    Edit schedule
                  </PortalButton>
                )}
                <SessionActionsMenu
                  items={[
                    ...(sched.status === "paused"
                      ? [
                          {
                            key: "edit",
                            label: "Edit schedule",
                            icon: Pencil,
                            onClick: () => onEdit?.(sched),
                          },
                        ]
                      : []),
                    ...menuItems,
                  ]}
                  ariaLabel={`More actions for ${sched.title}`}
                />
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
