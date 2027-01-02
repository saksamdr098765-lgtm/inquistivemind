"use client";

import { useState } from "react";
import {
  Calendar,
  ChevronDown,
  ClipboardCheck,
  Clock,
  ExternalLink,
  GraduationCap,
  History,
  Layers,
  Play,
  RefreshCw,
  Repeat,
  User,
  Users,
  Video,
} from "lucide-react";
import Modal from "@/app/Components/ui/Modals";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import {
  formatPlatformLabel,
  formatSessionDateTime,
  formatSessionTimeRange,
} from "@/Utils/formatSessionDate";
import { computeLiveJoinAccess, useNowTick } from "@/Utils/joinAccess";

function isSafeJoinUrl(url) {
  if (typeof url !== "string" || !url.trim()) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export default function SessionDetailsModal({
  isOpen,
  onClose,
  session,
  role = "student",
  onStartHost,
  onJoinClass,
  onComplete,
  onRetryZoom,
  onOpenAttendance,
}) {
  const nowMs = useNowTick(30000);
  const [zoomExpanded, setZoomExpanded] = useState(false);
  const [studentsExpanded, setStudentsExpanded] = useState(true);
  const [historyExpanded, setHistoryExpanded] = useState(false);
  if (!session) return null;

  const access = computeLiveJoinAccess(session, nowMs, role);
  const isZoomSession = session.platform === "zoom";
  const isZoomFailed = session.zoom?.status === "failed";
  const isZoomRetrying =
    session.zoom?.status === "pending" &&
    Number(session.zoom?.retryCount || 0) > 0 &&
    Boolean(session.zoom?.lastError);
  const linkReady =
    session.linkReady !== undefined
      ? Boolean(session.linkReady)
      : Boolean(session.zoom?.meetingId || isSafeJoinUrl(session.meetingLink));
  const canStartHost =
    (role === "admin" || role === "teacher") &&
    access.canHost &&
    isZoomSession &&
    Boolean(session.zoom?.meetingId) &&
    Boolean(onStartHost);
  const canJoin =
    access.canJoin &&
    !canStartHost &&
    linkReady &&
    (Boolean(onJoinClass) || isSafeJoinUrl(session.meetingLink));
  const showPreparing =
    access.canJoin && !linkReady && session.status === "scheduled";
  const showLinkError =
    showPreparing && isZoomSession && (isZoomFailed || isZoomRetrying);
  const showTeacherComplete =
    role === "teacher" &&
    session.status === "scheduled" &&
    ["live", "grace", "ended"].includes(access.state) &&
    Boolean(onComplete);
  const studentList = Array.isArray(session.students) ? session.students : [];
  const history = Array.isArray(session.rescheduleHistory) ? session.rescheduleHistory : [];
  const canOpenAttendance =
    (role === "admin" || role === "teacher") &&
    session.status === "completed" &&
    Boolean(onOpenAttendance);
  const attendanceLabel =
    session.attendanceStatus === "approved"
      ? "Verified"
      : session.attendanceStatus === "submitted"
        ? "Pending Review"
        : session.attendanceStatus === "rejected"
          ? "Rejected"
          : session.attendanceStatus === "draft"
            ? "Draft"
            : "Not Submitted";
  const attendanceVariant =
    session.attendanceStatus === "approved"
      ? "active"
      : session.attendanceStatus === "submitted"
        ? "scheduled"
        : session.attendanceStatus === "rejected"
          ? "cancelled"
          : session.attendanceStatus === "draft"
            ? "draft"
            : "pending";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title={session.title}
      subtitle={`${formatPlatformLabel(session.platform)} · ${session.timezone || "Asia/Kolkata"}`}
      actions={
        <div className="flex w-full flex-col-reverse gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
          {canStartHost && (
            <PortalButton
              variant="primary"
              size="sm"
              icon={Play}
              className="w-full min-h-[42px] sm:w-auto sm:min-h-[34px]"
              onClick={() => onStartHost(session)}
            >
              {role === "teacher" ? "Start Class" : "Start as Host"}
            </PortalButton>
          )}
          {canJoin &&
            (onJoinClass ? (
              <PortalButton
                variant="primary"
                size="sm"
                icon={ExternalLink}
                className="w-full min-h-[42px] sm:w-auto sm:min-h-[34px]"
                onClick={() => onJoinClass(session)}
              >
                Join Class
              </PortalButton>
            ) : (
              <a
                href={session.meetingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg bg-yellow-400 px-4 text-xs font-semibold text-slate-950 hover:bg-yellow-500 transition-colors sm:min-h-[38px] sm:w-auto"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Join Class
              </a>
            ))}
          {canOpenAttendance && (
            <PortalButton
              variant="primary"
              size="sm"
              icon={ClipboardCheck}
              className="w-full min-h-[42px] sm:hidden"
              onClick={() => onOpenAttendance(session)}
            >
              Open Attendance
            </PortalButton>
          )}
          {showPreparing && (
            <span
              className={`inline-flex min-h-[38px] items-center justify-center rounded-lg border px-3 text-xs font-medium ${
                showLinkError
                  ? "border-rose-200 bg-rose-50 text-rose-800"
                  : "border-amber-200 bg-amber-50 text-amber-800"
              }`}
            >
              {showLinkError
                ? role === "admin"
                  ? "Zoom link failed"
                  : "Link unavailable"
                : "Preparing link…"}
            </span>
          )}
          {showTeacherComplete && (
            <PortalButton
              variant="secondary"
              size="sm"
              className="w-full min-h-[42px] sm:w-auto sm:min-h-[34px]"
              onClick={() => onComplete(session)}
            >
              Mark Completed
            </PortalButton>
          )}
          <PortalButton
            variant="secondary"
            size="sm"
            className="w-full min-h-[42px] sm:w-auto sm:min-h-[34px]"
            onClick={onClose}
          >
            Close
          </PortalButton>
        </div>
      }
    >
      {/* Dedicated Mobile Session Details (< 640px) */}
      <div className="sm:hidden divide-y divide-slate-100 -mx-4 -my-4">
        {/* 1. Overview */}
        <section className="px-4 py-3.5 space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <PortalBadge variant={session.status}>{session.status}</PortalBadge>
            {session.status === "scheduled" && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
                <Clock className="h-3 w-3 text-slate-400" />
                {access.label}
              </span>
            )}
            {session.recurringSchedule && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                <Repeat className="h-3 w-3" />
                Recurring
              </span>
            )}
            {history.length > 0 && (
              <PortalBadge variant="yellow" dot={false}>
                Rescheduled {history.length}×
              </PortalBadge>
            )}
          </div>
          {session.description && (
            <p className="text-xs leading-relaxed text-slate-600 whitespace-pre-line break-words">
              {session.description}
            </p>
          )}
        </section>

        {/* 2. Schedule */}
        <section className="px-4 py-3.5 flex items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
            <Calendar className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Schedule
            </p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900">
              {formatSessionDateTime(session.startAt, session.timezone)}
            </p>
            <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
              {formatSessionTimeRange(session.startAt, session.endAt, session.timezone)} ·{" "}
              {session.durationMinutes} min
            </p>
          </div>
        </section>

        {/* 3. Assigned Teacher & Course */}
        <section className="px-4 py-3.5 space-y-3">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <User className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Assigned Teacher
              </p>
              <p className="mt-0.5 text-sm font-semibold text-slate-900 break-words">
                {session.teacher?.fullName || "Unassigned"}
              </p>
              {role === "admin" && session.teacher?.email && (
                <p className="truncate text-xs text-slate-500">{session.teacher.email}</p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <GraduationCap className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Course &amp; Batch
              </p>
              <p className="mt-0.5 text-sm font-semibold text-slate-900 break-words">
                {session.course?.title || "Custom / Direct Session"}
              </p>
              <p className="text-xs text-slate-500">
                {session.batch?.name || "No batch linked"}
              </p>
            </div>
          </div>
        </section>

        {/* 4. Zoom Meeting Details (expandable technical section) */}
        <section className="px-4 py-3.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Video className="h-4 w-4 shrink-0 text-slate-400" />
              <span className="text-xs font-semibold text-slate-900">
                {formatPlatformLabel(session.platform)}
              </span>
              {(role === "admin" || role === "teacher") && session.zoom?.enabled && (
                <PortalBadge
                  variant={
                    isZoomFailed
                      ? "cancelled"
                      : isZoomRetrying
                        ? "pending"
                        : session.zoom?.meetingId
                          ? "active"
                          : "yellow"
                  }
                  size="sm"
                  dot={false}
                >
                  {isZoomFailed
                    ? "Failed"
                    : isZoomRetrying
                      ? `Retrying (${session.zoom.retryCount}×)`
                      : session.zoom?.meetingId
                        ? "Synced"
                        : "Pending"}
                </PortalBadge>
              )}
            </div>
            {(role === "admin" || role === "teacher") && session.zoom?.enabled && (
              <button
                type="button"
                onClick={() => setZoomExpanded((p) => !p)}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500"
              >
                {zoomExpanded ? "Less" : "Details"}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${zoomExpanded ? "rotate-180" : ""}`}
                />
              </button>
            )}
          </div>

          {canJoin ? (
            <a
              href={session.meetingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block truncate text-xs font-medium text-sky-700 underline underline-offset-2"
            >
              {session.meetingLink}
            </a>
          ) : (
            <p className="text-xs text-slate-500">
              {session.status === "cancelled"
                ? "Link disabled (session cancelled)."
                : "Meeting link not active yet."}
            </p>
          )}

          {zoomExpanded && (role === "admin" || role === "teacher") && session.zoom?.enabled && (
            <div className="mt-2 rounded-xl bg-slate-50 p-3 space-y-1.5 text-xs text-slate-700">
              {session.zoom.meetingId && (
                <p>
                  Meeting ID:{" "}
                  <code className="rounded bg-white px-1.5 py-0.5 text-[11px]">
                    {session.zoom.meetingId}
                  </code>
                </p>
              )}
              {session.zoom.lastSyncedAt && (
                <p className="text-[11px] text-slate-500">
                  Last synced: {formatSessionDateTime(session.zoom.lastSyncedAt, session.timezone)}
                </p>
              )}
              {session.zoom.warning && (
                <p className="text-[11px] text-amber-800">{session.zoom.warning}</p>
              )}
              {role === "admin" && session.zoom.lastError && (
                <p className="text-[11px] text-rose-700 break-words">
                  Error: {session.zoom.lastError}
                </p>
              )}
              {role === "admin" &&
                (isZoomFailed || (isZoomRetrying && !session.zoom?.meetingId)) &&
                session.status !== "cancelled" &&
                onRetryZoom && (
                  <PortalButton
                    variant="outline"
                    size="sm"
                    icon={RefreshCw}
                    className="mt-1 min-h-[38px]"
                    onClick={() => onRetryZoom(session)}
                  >
                    Retry Zoom Sync
                  </PortalButton>
                )}
            </div>
          )}
        </section>

        {/* 5. Attendance Section (admin/teacher on completed sessions) */}
        {(role === "admin" || role === "teacher") && session.status === "completed" && (
          <section className="px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Attendance
              </p>
              <div className="mt-1">
                <PortalBadge variant={attendanceVariant} size="sm">
                  {attendanceLabel}
                </PortalBadge>
              </div>
            </div>
            {onOpenAttendance && (
              <PortalButton
                variant="outline"
                size="sm"
                icon={ClipboardCheck}
                className="shrink-0 min-h-[38px] rounded-xl"
                onClick={() => onOpenAttendance(session)}
              >
                Open
              </PortalButton>
            )}
          </section>
        )}

        {/* 6. Notes / Cancellation */}
        {(role === "admin" || role === "teacher") && session.notes && (
          <section className="px-4 py-3.5">
            <div className="rounded-xl bg-yellow-50/80 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-yellow-900">
                Notes / Agenda
              </p>
              <p className="mt-1 text-xs text-slate-800 whitespace-pre-line break-words">
                {session.notes}
              </p>
            </div>
          </section>
        )}

        {session.status === "cancelled" && (
          <section className="px-4 py-3.5">
            <div className="rounded-xl bg-rose-50 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-rose-800">
                Cancellation Reason
              </p>
              <p className="mt-1 text-xs text-rose-900 break-words">
                {session.cancellationReason || "Cancelled by administrator."}
              </p>
            </div>
          </section>
        )}

        {/* 7. Expandable Assigned Students */}
        {(role === "admin" || role === "teacher") && (
          <section className="px-4 py-3.5">
            <button
              type="button"
              onClick={() => setStudentsExpanded((p) => !p)}
              className="flex w-full items-center justify-between text-left"
            >
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                <Users className="h-3.5 w-3.5 text-slate-400" />
                Assigned Students ({studentList.length})
              </span>
              <ChevronDown
                className={`h-4 w-4 text-slate-400 transition-transform ${
                  studentsExpanded ? "rotate-180" : ""
                }`}
              />
            </button>
            {studentsExpanded && (
              studentList.length === 0 ? (
                <p className="mt-2 text-xs text-slate-500">No students assigned yet.</p>
              ) : (
                <ul className="mt-2 divide-y divide-slate-100">
                  {studentList.map((stu) => (
                    <li key={stu._id} className="flex items-center gap-2.5 py-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-yellow-100 text-[10px] font-bold text-yellow-900">
                        {(stu.fullName || "S").charAt(0).toUpperCase()}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-slate-900">
                          {stu.fullName}
                        </p>
                        {stu.email && (
                          <p className="truncate text-[11px] text-slate-500">{stu.email}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )
            )}
          </section>
        )}

        {/* 8. Expandable Reschedule History */}
        {history.length > 0 && (
          <section className="px-4 py-3.5">
            <button
              type="button"
              onClick={() => setHistoryExpanded((p) => !p)}
              className="flex w-full items-center justify-between text-left"
            >
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                <History className="h-3.5 w-3.5 text-slate-400" />
                Session History ({history.length})
              </span>
              <ChevronDown
                className={`h-4 w-4 text-slate-400 transition-transform ${
                  historyExpanded ? "rotate-180" : ""
                }`}
              />
            </button>
            {historyExpanded && (
              <div className="mt-2 space-y-2">
                {history.map((item, idx) => (
                  <div
                    key={`${item.changedAt}-${idx}`}
                    className="rounded-xl bg-slate-50 p-2.5 text-[11px] text-slate-700"
                  >
                    <p className="font-medium text-slate-900">
                      {formatSessionDateTime(item.previousStartAt, item.previousTimezone)} →{" "}
                      {formatSessionDateTime(item.newStartAt, item.newTimezone)}
                    </p>
                    {item.reason && (
                      <p className="mt-0.5 text-slate-600 break-words">{item.reason}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>

      {/* Approved Desktop Session Details (>= 640px) — preserved verbatim */}
      <div className="hidden sm:block space-y-5 p-4 sm:p-6 overflow-y-auto">
        <div className="flex flex-wrap items-center gap-2">
          <PortalBadge variant={session.status}>{session.status}</PortalBadge>
          {session.status === "scheduled" && (
            <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700">
              <Clock className="h-3 w-3 text-slate-400" />
              {access.label}
            </span>
          )}
          {history.length > 0 && (
            <PortalBadge variant="yellow" dot={false}>
              Rescheduled {history.length}×
            </PortalBadge>
          )}
          {session.recurringSchedule && (
            <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700">
              <Repeat className="h-3 w-3" />
              Recurring series
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-slate-500">
              <Calendar className="h-3.5 w-3.5" />
              Schedule
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {formatSessionDateTime(session.startAt, session.timezone)}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">
              <Clock className="mr-1 inline h-3 w-3" />
              {formatSessionTimeRange(session.startAt, session.endAt, session.timezone)} (
              {session.durationMinutes} min)
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-slate-500">
              <Video className="h-3.5 w-3.5" />
              Platform & Link
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {formatPlatformLabel(session.platform)}
            </p>
            {canJoin ? (
              <a
                href={session.meetingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0.5 block truncate text-xs font-medium text-sky-700 hover:underline"
              >
                {session.meetingLink}
              </a>
            ) : (
              <p className="mt-0.5 text-xs text-slate-500">
                {session.status === "cancelled"
                  ? "Link disabled (session cancelled)."
                  : "Meeting link not added yet."}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200/80 bg-white p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-slate-500">
              <User className="h-3.5 w-3.5" />
              Instructor
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {session.teacher?.fullName || "Unassigned"}
            </p>
            {role === "admin" && session.teacher?.email && (
              <p className="mt-0.5 truncate text-xs text-slate-500">{session.teacher.email}</p>
            )}
            {role === "admin" && session.teacher?.phone && (
              <p className="text-xs text-slate-500">{session.teacher.phone}</p>
            )}
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-white p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-slate-500">
              <GraduationCap className="h-3.5 w-3.5" />
              Course & Batch
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {session.course?.title || "Custom / Direct Session"}
            </p>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
              <Layers className="h-3 w-3 shrink-0" />
              {session.batch?.name || "No batch linked"}
            </p>
          </div>
        </div>

        {(role === "admin" || role === "teacher") && session.zoom?.enabled && (
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                Zoom Integration
              </p>
              {role === "admin" &&
                (isZoomFailed || (isZoomRetrying && !session.zoom?.meetingId)) &&
                session.status !== "cancelled" &&
                onRetryZoom && (
                <PortalButton
                  variant="secondary"
                  size="sm"
                  icon={RefreshCw}
                  onClick={() => onRetryZoom(session)}
                >
                  Retry sync
                </PortalButton>
              )}
            </div>
            <p className="text-xs text-slate-700">
              Status:{" "}
              <strong className="capitalize">
                {isZoomRetrying
                  ? `retrying (${session.zoom.retryCount}×)`
                  : String(session.zoom.status || "pending").replace(/_/g, " ")}
              </strong>
              {session.zoom.meetingId ? (
                <>
                  {" "}· Meeting ID: <code className="rounded bg-white px-1.5 py-0.5 border border-slate-200">{session.zoom.meetingId}</code>
                </>
              ) : (
                <>
                  {" "}· <span className="font-medium text-amber-800">No Zoom meeting created yet</span>
                </>
              )}
            </p>
            {(role === "admin" || role === "teacher") && session.zoom.meetingId && (
              <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs text-slate-700">
                <span>Live status:</span>
                <PortalBadge
                  variant={
                    session.zoom.liveStatus === "started"
                      ? "live"
                      : session.zoom.liveStatus === "ended"
                        ? "completed"
                        : "default"
                  }
                  size="sm"
                  dot={session.zoom.liveStatus === "started"}
                >
                  {session.zoom.liveStatus === "started"
                    ? "In Zoom Meeting"
                    : session.zoom.liveStatus === "ended"
                      ? "Zoom Ended"
                      : "Waiting for host"}
                </PortalBadge>
                {role === "admin" && session.zoom.lastEventAt && (
                  <span className="text-[11px] text-slate-500">
                    · Last event: {formatSessionDateTime(session.zoom.lastEventAt, session.timezone)}
                  </span>
                )}
              </div>
            )}
            {session.zoom.lastSyncedAt && (
              <p className="text-[11px] text-slate-500">
                Last synced: {formatSessionDateTime(session.zoom.lastSyncedAt, session.timezone)}
              </p>
            )}
            {session.zoom.warning && (
              <p className="text-[11px] text-amber-800">{session.zoom.warning}</p>
            )}
            {role === "admin" && session.zoom.lastError && (
              <p className="text-[11px] text-rose-700 break-words">
                Error: {session.zoom.lastError}
              </p>
            )}
          </div>
        )}

        {session.description && (
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Session Description
            </h3>
            <p className="mt-1.5 whitespace-pre-line text-sm text-slate-700 leading-relaxed break-words">
              {session.description}
            </p>
          </div>
        )}

        {(role === "admin" || role === "teacher") && session.notes && (
          <div className="rounded-xl border border-yellow-200/80 bg-yellow-50/50 p-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-yellow-900">
              Session Notes / Agenda
            </h3>
            <p className="mt-1 whitespace-pre-line text-sm text-slate-800 break-words">
              {session.notes}
            </p>
          </div>
        )}

        {session.status === "cancelled" && (
          <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-rose-800">
              Cancellation Details
            </h3>
            <p className="mt-1 text-sm text-rose-900 break-words">
              {session.cancellationReason || "Cancelled by administrator."}
            </p>
            {session.cancelledAt && (
              <p className="mt-0.5 text-[11px] text-rose-700">
                Cancelled on {formatSessionDateTime(session.cancelledAt, session.timezone)}
              </p>
            )}
          </div>
        )}

        {(role === "admin" || role === "teacher") && (
          <div>
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <Users className="h-3.5 w-3.5" />
              Assigned Students ({studentList.length})
            </h3>
            {studentList.length === 0 ? (
              <p className="mt-1.5 text-xs text-slate-500">No students assigned yet.</p>
            ) : (
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {studentList.map((stu) => (
                  <div
                    key={stu._id}
                    className="rounded-lg border border-slate-200/80 bg-white px-3 py-2 min-w-0"
                  >
                    <p className="truncate text-xs font-semibold text-slate-900">
                      {stu.fullName}
                    </p>
                    {stu.email && (
                      <p className="truncate text-[11px] text-slate-500">{stu.email}</p>
                    )}
                    {role === "admin" && stu.phone && (
                      <p className="truncate text-[11px] text-slate-400">{stu.phone}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {history.length > 0 && (
          <div>
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <History className="h-3.5 w-3.5" />
              Reschedule History
            </h3>
            <div className="mt-2 space-y-2">
              {history.map((item, idx) => (
                <div
                  key={`${item.changedAt}-${idx}`}
                  className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3 text-xs text-slate-700"
                >
                  <p className="font-medium text-slate-900">
                    {formatSessionDateTime(item.previousStartAt, item.previousTimezone)} →{" "}
                    {formatSessionDateTime(item.newStartAt, item.newTimezone)}
                  </p>
                  {item.reason && (
                    <p className="mt-0.5 text-slate-600 break-words">Reason: {item.reason}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
