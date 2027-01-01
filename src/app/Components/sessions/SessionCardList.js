"use client";

import {
  Calendar,
  Clock,
  ExternalLink,
  Eye,
  GraduationCap,
  Layers,
  Pencil,
  CalendarClock,
  CheckCircle2,
  XCircle,
  Trash2,
  User,
  Users,
  Video,
} from "lucide-react";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import {
  formatPlatformLabel,
  formatSessionDate,
  formatSessionTimeRange,
} from "@/Utils/formatSessionDate";

function isSafeJoinUrl(url) {
  if (typeof url !== "string" || !url.trim()) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export default function SessionCardList({
  sessions = [],
  role = "student",
  onView,
  onEdit,
  onReschedule,
  onComplete,
  onCancel,
  onDelete,
}) {
  return (
    <div className="space-y-3">
      {sessions.map((session) => {
        const canJoin =
          session.status === "scheduled" && isSafeJoinUrl(session.meetingLink);
        const studentCount =
          session.studentCount ?? (Array.isArray(session.students) ? session.students.length : 0);

        return (
          <PortalCard
            key={session._id}
            className="p-4 transition-colors hover:border-yellow-300/80 min-w-0"
          >
            <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onView?.(session)}
                    className="min-w-0 text-left text-sm sm:text-[15px] font-semibold text-slate-900 hover:text-yellow-700 transition-colors cursor-pointer break-words"
                  >
                    {session.title}
                  </button>
                  <PortalBadge variant={session.status} size="sm">
                    {session.status}
                  </PortalBadge>
                  {session.rescheduleHistory?.length > 0 && session.status === "scheduled" && (
                    <PortalBadge variant="yellow" size="sm" dot={false}>
                      Rescheduled
                    </PortalBadge>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5 min-w-0">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="truncate">
                      {formatSessionDate(session.startAt, session.timezone)}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 min-w-0">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="truncate">
                      {formatSessionTimeRange(session.startAt, session.endAt, session.timezone)} (
                      {session.durationMinutes} min)
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 min-w-0">
                    <Video className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span>{formatPlatformLabel(session.platform)}</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                  {role !== "teacher" && session.teacher?.fullName && (
                    <span className="inline-flex items-center gap-1.5 min-w-0">
                      <User className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span className="truncate">
                        Instructor: <strong className="font-medium text-slate-700">{session.teacher.fullName}</strong>
                      </span>
                    </span>
                  )}
                  {session.course?.title && (
                    <span className="inline-flex items-center gap-1.5 min-w-0">
                      <GraduationCap className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span className="truncate">{session.course.title}</span>
                    </span>
                  )}
                  {session.batch?.name && (
                    <span className="inline-flex items-center gap-1.5 min-w-0">
                      <Layers className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span className="truncate">{session.batch.name}</span>
                    </span>
                  )}
                  {(role === "admin" || role === "teacher") && (
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span>
                        {studentCount} {studentCount === 1 ? "student" : "students"}
                      </span>
                    </span>
                  )}
                </div>

                {session.status === "cancelled" && session.cancellationReason && (
                  <p className="rounded-lg border border-rose-200/80 bg-rose-50/60 px-3 py-1.5 text-xs text-rose-800 break-words">
                    Cancelled: {session.cancellationReason}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0 pt-1 lg:pt-0 lg:justify-end">
                {canJoin && (
                  <a
                    href={session.meetingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-yellow-400 px-3 text-xs font-semibold text-slate-950 transition-colors hover:bg-yellow-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/60"
                  >
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    Join
                  </a>
                )}

                <PortalButton
                  variant="secondary"
                  size="sm"
                  icon={Eye}
                  onClick={() => onView?.(session)}
                >
                  Details
                </PortalButton>

                {role === "admin" && (
                  <>
                    <PortalButton
                      variant="ghost"
                      size="sm"
                      icon={Pencil}
                      aria-label={`Edit ${session.title}`}
                      onClick={() => onEdit?.(session)}
                    >
                      Edit
                    </PortalButton>

                    {session.status === "scheduled" && (
                      <>
                        <PortalButton
                          variant="ghost"
                          size="sm"
                          icon={CalendarClock}
                          aria-label={`Reschedule ${session.title}`}
                          onClick={() => onReschedule?.(session)}
                        >
                          Reschedule
                        </PortalButton>
                        <PortalButton
                          variant="ghost"
                          size="sm"
                          icon={CheckCircle2}
                          aria-label={`Mark ${session.title} completed`}
                          onClick={() => onComplete?.(session)}
                        >
                          Complete
                        </PortalButton>
                        <PortalButton
                          variant="ghost"
                          size="sm"
                          icon={XCircle}
                          aria-label={`Cancel ${session.title}`}
                          onClick={() => onCancel?.(session)}
                          className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                        >
                          Cancel
                        </PortalButton>
                      </>
                    )}

                    <PortalButton
                      variant="ghost"
                      size="sm"
                      icon={Trash2}
                      aria-label={`Delete ${session.title}`}
                      onClick={() => onDelete?.(session)}
                      className="text-slate-500 hover:bg-rose-50 hover:text-rose-700"
                    >
                      <span className="sr-only">Delete</span>
                    </PortalButton>
                  </>
                )}
              </div>
            </div>
          </PortalCard>
        );
      })}
    </div>
  );
}
