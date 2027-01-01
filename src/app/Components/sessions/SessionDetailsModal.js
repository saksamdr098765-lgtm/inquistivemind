"use client";

import {
  Calendar,
  Clock,
  ExternalLink,
  GraduationCap,
  History,
  Layers,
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

function isSafeJoinUrl(url) {
  if (typeof url !== "string" || !url.trim()) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export default function SessionDetailsModal({ isOpen, onClose, session, role = "student" }) {
  if (!session) return null;

  const canJoin = session.status === "scheduled" && isSafeJoinUrl(session.meetingLink);
  const studentList = Array.isArray(session.students) ? session.students : [];
  const history = Array.isArray(session.rescheduleHistory) ? session.rescheduleHistory : [];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title={session.title}
      subtitle={`${formatPlatformLabel(session.platform)} · ${session.timezone || "Asia/Kolkata"}`}
      actions={
        <div className="flex flex-wrap items-center justify-end gap-2">
          {canJoin && (
            <a
              href={session.meetingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-yellow-400 px-4 text-xs font-semibold text-slate-950 hover:bg-yellow-500 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Join Session
            </a>
          )}
          <PortalButton variant="secondary" size="sm" onClick={onClose}>
            Close
          </PortalButton>
        </div>
      }
    >
      <div className="space-y-5 p-4 sm:p-6 overflow-y-auto">
        <div className="flex flex-wrap items-center gap-2">
          <PortalBadge variant={session.status}>{session.status}</PortalBadge>
          {history.length > 0 && (
            <PortalBadge variant="yellow" dot={false}>
              Rescheduled {history.length}×
            </PortalBadge>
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
