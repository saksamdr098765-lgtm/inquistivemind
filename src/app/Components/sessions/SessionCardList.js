"use client";

import { useState } from "react";
import {
  AlertCircle,
  Calendar,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Clock,
  ExternalLink,
  Eye,
  GraduationCap,
  Layers,
  Pencil,
  Play,
  RefreshCw,
  Repeat,
  Trash2,
  User,
  Users,
  Video,
  XCircle,
} from "lucide-react";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import SessionActionsMenu from "@/app/Components/sessions/SessionActionsMenu";
import {
  formatPlatformLabel,
  formatSessionDate,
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

const ZOOM_STATUS_META = {
  pending: { label: "Zoom Pending", variant: "pending" },
  creating: { label: "Zoom Creating", variant: "scheduled" },
  synced: { label: "Zoom Connected", variant: "active" },
  update_pending: { label: "Zoom Updating", variant: "scheduled" },
  cancellation_pending: { label: "Zoom Cancelling", variant: "pending" },
  cancelled: { label: "Zoom Cancelled", variant: "cancelled" },
  failed: { label: "Zoom Failed", variant: "cancelled" },
};

function summarizeError(message) {
  if (!message) return "";
  const clean = String(message).replace(/\s+/g, " ").trim();
  const lower = clean.toLowerCase();
  if (lower.includes("daily rate limit")) {
    return "Daily Zoom API rate limit (100/day) reached. Retries resume at GMT 00:00.";
  }
  if (lower.includes("rate limit")) {
    return "Zoom API rate limit reached. Try retrying shortly.";
  }
  if (lower.includes("timed out") || lower.includes("timeout")) {
    return "Zoom API request timed out.";
  }
  if (clean.length > 88) return `${clean.slice(0, 88).trim()}…`;
  return clean;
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
  onStartHost,
  onJoinClass,
  onRetryZoom,
  onOpenAttendance,
}) {
  const nowMs = useNowTick(30000);
  const [expandedErrors, setExpandedErrors] = useState({});

  const toggleError = (id) => {
    setExpandedErrors((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-3">
      {sessions.map((session) => {
        const access = computeLiveJoinAccess(session, nowMs, role);
        const isZoomSession = session.platform === "zoom";
        const isZoomFailed = session.zoom?.status === "failed";
        const isZoomRetrying =
          session.zoom?.status === "pending" &&
          Number(session.zoom?.retryCount || 0) > 0 &&
          Boolean(session.zoom?.lastError);
        const isZoomInFlight =
          isZoomSession &&
          session.status !== "cancelled" &&
          !session.zoom?.meetingId &&
          ["pending", "creating"].includes(session.zoom?.status) &&
          !isZoomRetrying &&
          !isZoomFailed &&
          nowMs - new Date(session.updatedAt || session.createdAt || 0).getTime() <
            2 * 60 * 1000;
        const isZoomMissing =
          isZoomSession &&
          session.status === "scheduled" &&
          !session.zoom?.meetingId &&
          !isZoomInFlight;
        const zoomLiveStatus = session.zoom?.liveStatus || "waiting";
        const showZoomLiveBadge =
          (role === "admin" || role === "teacher") &&
          isZoomSession &&
          session.status === "scheduled" &&
          Boolean(session.zoom?.meetingId) &&
          (zoomLiveStatus === "started" || zoomLiveStatus === "ended");
        const zoomBadgeMeta = isZoomFailed
          ? ZOOM_STATUS_META.failed
          : isZoomRetrying
            ? {
                label: `Zoom Retrying (${session.zoom.retryCount}×)`,
                variant: "pending",
              }
            : ZOOM_STATUS_META[session.zoom?.status];

        const canRetryZoom =
          role === "admin" &&
          isZoomSession &&
          session.status !== "cancelled" &&
          (isZoomFailed || (isZoomRetrying && !session.zoom?.meetingId)) &&
          Boolean(onRetryZoom);

        const canOpenAttendance =
          (role === "admin" || role === "teacher") &&
          session.status === "completed" &&
          Boolean(onOpenAttendance);

        const linkReady =
          session.linkReady !== undefined
            ? Boolean(session.linkReady)
            : Boolean(session.zoom?.meetingId || isSafeJoinUrl(session.meetingLink));
        const showStartHost =
          (role === "admin" || role === "teacher") &&
          access.canHost &&
          isZoomSession &&
          Boolean(session.zoom?.meetingId) &&
          Boolean(onStartHost);
        const showJoinButton =
          access.canJoin &&
          !showStartHost &&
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

        const studentCount =
          session.studentCount ??
          (Array.isArray(session.students) ? session.students.length : 0);

        const hasZoomError =
          role === "admin" &&
          isZoomSession &&
          session.status !== "cancelled" &&
          Boolean(session.zoom?.lastError);
        const errorExpanded = Boolean(expandedErrors[session._id]);
        const shortError = summarizeError(session.zoom?.lastError);
        const hasMoreDetails =
          shortError !== String(session.zoom?.lastError || "").replace(/\s+/g, " ").trim();

        const accentClass =
          role === "admin" && isZoomFailed
            ? "border-l-[3px] border-l-rose-500"
            : role === "admin" && isZoomRetrying
              ? "border-l-[3px] border-l-amber-400"
              : role === "admin" && isZoomMissing
                ? "border-l-[3px] border-l-yellow-400"
                : "";

        // Overflow items for desktop admin (secondary & destructive actions)
        const desktopMenuItems =
          role === "admin"
            ? [
                {
                  key: "reschedule",
                  label: "Reschedule",
                  icon: CalendarClock,
                  hidden: session.status !== "scheduled" || !onReschedule,
                  onClick: () => onReschedule?.(session),
                },
                {
                  key: "complete",
                  label: "Mark completed",
                  icon: CheckCircle2,
                  hidden: session.status !== "scheduled" || !onComplete,
                  onClick: () => onComplete?.(session),
                },
                {
                  key: "cancel",
                  label: "Cancel session",
                  icon: XCircle,
                  destructive: true,
                  hidden: session.status !== "scheduled" || !onCancel,
                  onClick: () => onCancel?.(session),
                },
                {
                  key: "delete",
                  label: "Delete session",
                  icon: Trash2,
                  destructive: true,
                  hidden: !onDelete,
                  onClick: () => onDelete?.(session),
                },
              ]
            : [];

        // Overflow items for mobile admin (all non-primary actions)
        const mobilePrimaryKey = showStartHost
          ? "start"
          : showJoinButton
            ? "join"
            : canRetryZoom
              ? "retry"
              : canOpenAttendance
                ? "attendance"
                : "details";

        const mobileMenuItems =
          role === "admin"
            ? [
                {
                  key: "details",
                  label: "View details",
                  icon: Eye,
                  hidden: mobilePrimaryKey === "details" || !onView,
                  onClick: () => onView?.(session),
                },
                {
                  key: "edit",
                  label: "Edit session",
                  icon: Pencil,
                  hidden: !onEdit,
                  onClick: () => onEdit?.(session),
                },
                {
                  key: "retry",
                  label: "Retry Zoom sync",
                  icon: RefreshCw,
                  hidden: !canRetryZoom || mobilePrimaryKey === "retry",
                  onClick: () => onRetryZoom?.(session),
                },
                {
                  key: "reschedule",
                  label: "Reschedule",
                  icon: CalendarClock,
                  hidden: session.status !== "scheduled" || !onReschedule,
                  onClick: () => onReschedule?.(session),
                },
                {
                  key: "complete",
                  label: "Mark completed",
                  icon: CheckCircle2,
                  hidden: session.status !== "scheduled" || !onComplete,
                  onClick: () => onComplete?.(session),
                },
                {
                  key: "cancel",
                  label: "Cancel session",
                  icon: XCircle,
                  destructive: true,
                  hidden: session.status !== "scheduled" || !onCancel,
                  onClick: () => onCancel?.(session),
                },
                {
                  key: "delete",
                  label: "Delete session",
                  icon: Trash2,
                  destructive: true,
                  hidden: !onDelete,
                  onClick: () => onDelete?.(session),
                },
              ]
            : [];

        const countdownTone =
          access.state === "live"
            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
            : access.state === "join_window" || access.state === "grace"
              ? "border-yellow-300/90 bg-yellow-50 text-yellow-900"
              : "border-slate-200 bg-slate-50 text-slate-600";

        return (
          <article
            key={session._id}
            className={`rounded-2xl sm:rounded-xl border border-slate-200/80 sm:border-slate-200/90 bg-white p-3.5 sm:p-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors hover:border-slate-300 min-w-0 ${accentClass}`}
          >
            {/* Dedicated Mobile-First App Card (< 640px) */}
            <div className="sm:hidden space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onView?.(session)}
                  className="min-w-0 flex-1 text-left text-[15px] font-semibold leading-snug text-slate-900 active:opacity-75 break-words"
                >
                  {session.title}
                </button>
                <PortalBadge variant={session.status} size="sm" className="shrink-0">
                  {session.status}
                </PortalBadge>
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-medium text-slate-800">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span className="whitespace-nowrap">
                    {formatSessionDate(session.startAt, session.timezone)}
                  </span>
                  <span className="text-slate-300">·</span>
                  <span className="tabular-nums text-slate-700">
                    {formatSessionTimeRange(
                      session.startAt,
                      session.endAt,
                      session.timezone
                    )}
                  </span>
                  <span className="text-[11px] font-normal text-slate-400 tabular-nums">
                    ({session.durationMinutes}m)
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
                  {role !== "teacher" && session.teacher?.fullName && (
                    <span className="inline-flex items-center gap-1 min-w-0 max-w-full">
                      <User className="h-3 w-3 shrink-0 text-slate-400" />
                      <span className="truncate font-medium text-slate-600">
                        {session.teacher.fullName}
                      </span>
                    </span>
                  )}
                  {(role === "admin" || role === "teacher") && (
                    <span className="inline-flex items-center gap-1 whitespace-nowrap tabular-nums">
                      <Users className="h-3 w-3 shrink-0 text-slate-400" />
                      {studentCount} {studentCount === 1 ? "student" : "students"}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    <Video className="h-3 w-3 shrink-0 text-slate-400" />
                    {formatPlatformLabel(session.platform)}
                  </span>
                </div>
              </div>

              {(session.status === "scheduled" ||
                session.recurringSchedule ||
                showZoomLiveBadge ||
                (role === "admin" && isZoomFailed) ||
                (role === "admin" && isZoomRetrying) ||
                (role === "admin" && isZoomMissing) ||
                ((role === "admin" || role === "teacher") && session.status === "completed")) && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {session.status === "scheduled" && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap ${countdownTone}`}
                    >
                      <Clock className="h-2.5 w-2.5 shrink-0" />
                      {access.label}
                    </span>
                  )}
                  {session.recurringSchedule && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600 whitespace-nowrap">
                      <Repeat className="h-2.5 w-2.5 shrink-0" />
                      Recurring
                    </span>
                  )}
                  {showZoomLiveBadge && (
                    <PortalBadge
                      variant={zoomLiveStatus === "started" ? "live" : "completed"}
                      size="sm"
                      dot={zoomLiveStatus === "started"}
                    >
                      {zoomLiveStatus === "started" ? "Live" : "Ended"}
                    </PortalBadge>
                  )}
                  {(role === "admin" || role === "teacher") &&
                    session.zoom?.enabled &&
                    zoomBadgeMeta &&
                    (isZoomFailed || isZoomRetrying || role === "admin") && (
                      <PortalBadge
                        variant={zoomBadgeMeta.variant}
                        size="sm"
                        dot={zoomBadgeMeta.variant === "active" || isZoomFailed}
                      >
                        {zoomBadgeMeta.label}
                      </PortalBadge>
                    )}
                  {role === "admin" && isZoomMissing && !isZoomFailed && !isZoomRetrying && (
                    <PortalBadge variant="yellow" size="sm" dot={false}>
                      No Zoom
                    </PortalBadge>
                  )}
                  {(role === "admin" || role === "teacher") &&
                    session.status === "completed" && (
                      <PortalBadge
                        variant={
                          session.attendanceStatus === "approved"
                            ? "active"
                            : session.attendanceStatus === "submitted"
                              ? "scheduled"
                              : session.attendanceStatus === "rejected"
                                ? "cancelled"
                                : "pending"
                        }
                        size="sm"
                        dot={false}
                      >
                        {session.attendanceStatus === "approved"
                          ? "Verified"
                          : session.attendanceStatus === "submitted"
                            ? "In Review"
                            : session.attendanceStatus === "rejected"
                              ? "Rejected"
                              : session.attendanceStatus === "draft"
                                ? "Draft"
                                : "Attendance Needed"}
                      </PortalBadge>
                    )}
                </div>
              )}

              {hasZoomError && (
                <div
                  className={`rounded-xl px-3 py-2 text-[11px] leading-snug ${
                    isZoomFailed
                      ? "bg-rose-50 text-rose-800"
                      : "bg-amber-50 text-amber-900"
                  }`}
                >
                  <span className="font-semibold">
                    {isZoomFailed ? "Zoom failed: " : `Retry ${session.zoom.retryCount || 1}: `}
                  </span>
                  <span className="break-words">
                    {errorExpanded ? session.zoom.lastError : shortError}
                  </span>
                  {hasMoreDetails && (
                    <button
                      type="button"
                      onClick={() => toggleError(session._id)}
                      className="ml-1.5 font-semibold underline underline-offset-2"
                    >
                      {errorExpanded ? "Hide" : "Details"}
                    </button>
                  )}
                </div>
              )}

              {session.status === "cancelled" && session.cancellationReason && (
                <p className="rounded-xl bg-rose-50 px-3 py-2 text-[11px] text-rose-800 break-words">
                  <span className="font-semibold">Cancelled:</span> {session.cancellationReason}
                </p>
              )}

              <div className="flex items-center gap-2 pt-1">
                {showStartHost ? (
                  <PortalButton
                    variant="secondary"
                    size="md"
                    icon={Play}
                    className="flex-1 min-h-[42px] rounded-xl"
                    onClick={() => onStartHost(session)}
                  >
                    {role === "teacher" ? "Start Class" : "Start as Host"}
                  </PortalButton>
                ) : showJoinButton ? (
                  onJoinClass ? (
                    <PortalButton
                      variant="secondary"
                      size="md"
                      icon={ExternalLink}
                      className="flex-1 min-h-[42px] rounded-xl"
                      onClick={() => onJoinClass(session)}
                    >
                      Join Class
                    </PortalButton>
                  ) : (
                    <a
                      href={session.meetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 text-[13px] font-medium text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      Join Class
                    </a>
                  )
                ) : canRetryZoom ? (
                  <PortalButton
                    variant="secondary"
                    size="md"
                    icon={RefreshCw}
                    className="flex-1 min-h-[42px] rounded-xl"
                    onClick={() => onRetryZoom(session)}
                  >
                    Retry Zoom
                  </PortalButton>
                ) : canOpenAttendance ? (
                  <PortalButton
                    variant="secondary"
                    size="md"
                    icon={ClipboardCheck}
                    className="flex-1 min-h-[42px] rounded-xl"
                    onClick={() => onOpenAttendance(session)}
                  >
                    Open Attendance
                  </PortalButton>
                ) : (
                  <PortalButton
                    variant="outline"
                    size="md"
                    icon={Eye}
                    className="flex-1 min-h-[42px] rounded-xl"
                    onClick={() => onView?.(session)}
                  >
                    View details
                  </PortalButton>
                )}

                {showTeacherComplete && (
                  <PortalButton
                    variant="outline"
                    size="md"
                    icon={CheckCircle2}
                    className="min-h-[42px] rounded-xl"
                    onClick={() => onComplete(session)}
                  >
                    Complete
                  </PortalButton>
                )}

                {showPreparing && (
                  <span
                    className={`inline-flex min-h-[42px] items-center rounded-xl px-2.5 text-[11px] font-medium whitespace-nowrap ${
                      showLinkError
                        ? "bg-rose-50 text-rose-700"
                        : "bg-amber-50 text-amber-800"
                    }`}
                  >
                    {showLinkError ? (role === "admin" ? "Failed" : "Unavailable") : "Preparing…"}
                  </span>
                )}

                {role === "admin" && (
                  <SessionActionsMenu
                    items={mobileMenuItems}
                    ariaLabel={`More actions for ${session.title}`}
                  />
                )}
              </div>
            </div>

            {/* Approved Desktop Layout (>= 640px) — preserved verbatim */}
            <div className="hidden sm:block">
            {/* Top section: Title + Status badges + Desktop Actions */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                  <button
                    type="button"
                    onClick={() => onView?.(session)}
                    className="min-w-0 max-w-full text-left text-[15px] font-semibold leading-snug text-slate-900 transition-colors hover:text-slate-700 hover:underline decoration-yellow-400 underline-offset-4 cursor-pointer break-words"
                  >
                    {session.title}
                  </button>
                  {session.status === "scheduled" && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap ${countdownTone}`}
                    >
                      <Clock className="h-2.5 w-2.5 shrink-0" />
                      {access.label}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <PortalBadge variant={session.status} size="sm">
                    {session.status}
                  </PortalBadge>
                  {session.recurringSchedule && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-600 whitespace-nowrap">
                      <Repeat className="h-2.5 w-2.5 shrink-0" />
                      Recurring
                    </span>
                  )}
                  {session.rescheduleHistory?.length > 0 &&
                    session.status === "scheduled" && (
                      <PortalBadge variant="yellow" size="sm" dot={false}>
                        Rescheduled
                      </PortalBadge>
                    )}
                  {(role === "admin" || role === "teacher") &&
                    session.zoom?.enabled &&
                    zoomBadgeMeta && (
                      <PortalBadge
                        variant={zoomBadgeMeta.variant}
                        size="sm"
                        dot={zoomBadgeMeta.variant === "active" || isZoomFailed}
                      >
                        {zoomBadgeMeta.label}
                      </PortalBadge>
                    )}
                  {role === "admin" && isZoomMissing && !isZoomFailed && !isZoomRetrying && (
                    <PortalBadge variant="yellow" size="sm" dot={false}>
                      No Zoom Meeting
                    </PortalBadge>
                  )}
                  {showZoomLiveBadge && (
                    <PortalBadge
                      variant={zoomLiveStatus === "started" ? "live" : "completed"}
                      size="sm"
                      dot={zoomLiveStatus === "started"}
                    >
                      {zoomLiveStatus === "started" ? "In Zoom Meeting" : "Zoom Ended"}
                    </PortalBadge>
                  )}
                  {(role === "admin" || role === "teacher") &&
                    session.status === "completed" && (
                      <PortalBadge
                        variant={
                          session.attendanceStatus === "approved"
                            ? "active"
                            : session.attendanceStatus === "submitted"
                              ? "scheduled"
                              : session.attendanceStatus === "rejected"
                                ? "cancelled"
                                : "pending"
                        }
                        size="sm"
                        dot={false}
                      >
                        {session.attendanceStatus === "approved"
                          ? "Attendance Verified"
                          : session.attendanceStatus === "submitted"
                            ? "Attendance Review"
                            : session.attendanceStatus === "rejected"
                              ? "Attendance Rejected"
                              : session.attendanceStatus === "draft"
                                ? "Attendance Draft"
                                : "Attendance Needed"}
                      </PortalBadge>
                    )}
                </div>
              </div>

              {/* Desktop actions */}
              <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                {showStartHost && (
                  <PortalButton
                    variant="secondary"
                    size="sm"
                    icon={Play}
                    onClick={() => onStartHost(session)}
                  >
                    {role === "teacher" ? "Start Class" : "Start as Host"}
                  </PortalButton>
                )}

                {showJoinButton &&
                  (onJoinClass ? (
                    <PortalButton
                      variant="secondary"
                      size="sm"
                      icon={ExternalLink}
                      onClick={() => onJoinClass(session)}
                    >
                      Join Class
                    </PortalButton>
                  ) : (
                    <a
                      href={session.meetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 text-xs font-medium text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/70"
                    >
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      Join Class
                    </a>
                  ))}

                {showPreparing && (
                  <span
                    className={`inline-flex min-h-[34px] items-center rounded-lg border px-2.5 text-[11px] font-medium whitespace-nowrap ${
                      showLinkError
                        ? "border-rose-200 bg-rose-50 text-rose-700"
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

                {canRetryZoom && (
                  <PortalButton
                    variant="outline"
                    size="sm"
                    icon={RefreshCw}
                    onClick={() => onRetryZoom(session)}
                    className="border-amber-200/90 text-amber-900 hover:bg-amber-50 hover:border-amber-300"
                  >
                    Retry Zoom
                  </PortalButton>
                )}

                {showTeacherComplete && (
                  <PortalButton
                    variant="outline"
                    size="sm"
                    icon={CheckCircle2}
                    onClick={() => onComplete(session)}
                  >
                    Complete
                  </PortalButton>
                )}

                {canOpenAttendance && (
                  <PortalButton
                    variant="secondary"
                    size="sm"
                    icon={ClipboardCheck}
                    onClick={() => onOpenAttendance(session)}
                  >
                    Open Attendance
                  </PortalButton>
                )}

                <PortalButton
                  variant="outline"
                  size="sm"
                  icon={Eye}
                  onClick={() => onView?.(session)}
                >
                  Details
                </PortalButton>

                {role === "admin" && onEdit && (
                  <PortalButton
                    variant="outline"
                    size="sm"
                    icon={Pencil}
                    aria-label={`Edit ${session.title}`}
                    onClick={() => onEdit(session)}
                  >
                    Edit
                  </PortalButton>
                )}

                {role === "admin" && (
                  <SessionActionsMenu
                    items={desktopMenuItems}
                    ariaLabel={`More actions for ${session.title}`}
                  />
                )}
              </div>
            </div>

            {/* Middle section: Compact scannable metadata */}
            <div className="mt-3 grid grid-cols-1 gap-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600 sm:flex sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-1.5">
              <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-5">
                <span className="inline-flex items-center gap-1.5 min-w-0 font-medium text-slate-800">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span className="whitespace-nowrap">
                    {formatSessionDate(session.startAt, session.timezone)}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 min-w-0 text-slate-600">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span className="tabular-nums break-words">
                    {formatSessionTimeRange(
                      session.startAt,
                      session.endAt,
                      session.timezone
                    )}{" "}
                    <span className="text-slate-400">
                      ({session.durationMinutes}m)
                    </span>
                  </span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-slate-600 sm:contents">
                <span className="inline-flex items-center gap-1.5 min-w-0">
                  <Video className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span className="truncate">
                    {formatPlatformLabel(session.platform)}
                  </span>
                </span>

                {role !== "teacher" && session.teacher?.fullName && (
                  <span className="inline-flex items-center gap-1.5 min-w-0">
                    <User className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="truncate font-medium text-slate-700">
                      {session.teacher.fullName}
                    </span>
                  </span>
                )}

                {(role === "admin" || role === "teacher") && (
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <Users className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="tabular-nums">
                      {studentCount} {studentCount === 1 ? "student" : "students"}
                    </span>
                  </span>
                )}

                {session.course?.title && (
                  <span className="inline-flex items-center gap-1.5 min-w-0 text-slate-500">
                    <GraduationCap className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="truncate">{session.course.title}</span>
                  </span>
                )}

                {session.batch?.name && (
                  <span className="inline-flex items-center gap-1.5 min-w-0 text-slate-500">
                    <Layers className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="truncate">{session.batch.name}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Bottom section: Compact expandable Zoom error or cancellation reason */}
            {hasZoomError && (
              <div
                className={`mt-3 rounded-lg border px-3 py-2 text-xs ${
                  isZoomFailed
                    ? "border-rose-200/80 bg-rose-50/70 text-rose-800"
                    : "border-amber-200/80 bg-amber-50/70 text-amber-900"
                }`}
              >
                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-2 min-w-0">
                    <AlertCircle
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                        isZoomFailed ? "text-rose-500" : "text-amber-600"
                      }`}
                    />
                    <p className="min-w-0 break-words leading-snug">
                      <span className="font-semibold">
                        {isZoomFailed
                          ? "Zoom failed:"
                          : `Retry ${session.zoom.retryCount || 1}:`}
                      </span>{" "}
                      {errorExpanded ? session.zoom.lastError : shortError}
                    </p>
                  </div>
                  {hasMoreDetails && (
                    <div className="flex items-center gap-3 pl-5 sm:pl-0 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleError(session._id)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold underline decoration-current/40 underline-offset-2 hover:opacity-80 cursor-pointer whitespace-nowrap"
                      >
                        {errorExpanded ? (
                          <>
                            Hide <ChevronUp className="h-3 w-3" />
                          </>
                        ) : (
                          <>
                            Full error <ChevronDown className="h-3 w-3" />
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {session.status === "cancelled" && session.cancellationReason && (
              <p className="mt-3 rounded-lg border border-rose-200/80 bg-rose-50/60 px-3 py-2 text-xs text-rose-800 break-words">
                <span className="font-semibold">Cancelled:</span>{" "}
                {session.cancellationReason}
              </p>
            )}

            {/* Mobile-first bottom action bar (thumb zone, zero horizontal scrolling) */}
            <div className="mt-3 flex sm:hidden items-center gap-2 border-t border-slate-100 pt-3">
              {showStartHost ? (
                <PortalButton
                  variant="secondary"
                  size="md"
                  icon={Play}
                  className="flex-1 min-h-[42px]"
                  onClick={() => onStartHost(session)}
                >
                  {role === "teacher" ? "Start Class" : "Start as Host"}
                </PortalButton>
              ) : showJoinButton ? (
                onJoinClass ? (
                  <PortalButton
                    variant="secondary"
                    size="md"
                    icon={ExternalLink}
                    className="flex-1 min-h-[42px]"
                    onClick={() => onJoinClass(session)}
                  >
                    Join Class
                  </PortalButton>
                ) : (
                  <a
                    href={session.meetingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 text-[13px] font-medium text-white transition-colors hover:bg-slate-800"
                  >
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    Join Class
                  </a>
                )
              ) : canRetryZoom ? (
                <PortalButton
                  variant="secondary"
                  size="md"
                  icon={RefreshCw}
                  className="flex-1 min-h-[42px]"
                  onClick={() => onRetryZoom(session)}
                >
                  Retry Zoom
                </PortalButton>
              ) : canOpenAttendance ? (
                <PortalButton
                  variant="secondary"
                  size="md"
                  icon={ClipboardCheck}
                  className="flex-1 min-h-[42px]"
                  onClick={() => onOpenAttendance(session)}
                >
                  Open Attendance
                </PortalButton>
              ) : (
                <PortalButton
                  variant="outline"
                  size="md"
                  icon={Eye}
                  className="flex-1 min-h-[42px]"
                  onClick={() => onView?.(session)}
                >
                  View details
                </PortalButton>
              )}

              {showTeacherComplete && (
                <PortalButton
                  variant="outline"
                  size="md"
                  icon={CheckCircle2}
                  className="min-h-[42px]"
                  onClick={() => onComplete(session)}
                >
                  Complete
                </PortalButton>
              )}

              {showPreparing && (
                <span
                  className={`inline-flex min-h-[42px] items-center rounded-lg border px-2.5 text-[11px] font-medium whitespace-nowrap ${
                    showLinkError
                      ? "border-rose-200 bg-rose-50 text-rose-700"
                      : "border-amber-200 bg-amber-50 text-amber-800"
                  }`}
                >
                  {showLinkError
                    ? role === "admin"
                      ? "Link failed"
                      : "Unavailable"
                    : "Preparing…"}
                </span>
              )}

              {role === "admin" && (
                <SessionActionsMenu
                  items={mobileMenuItems}
                  ariaLabel={`More actions for ${session.title}`}
                />
              )}
            </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
