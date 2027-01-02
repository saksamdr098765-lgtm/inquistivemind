"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  History,
  Lock,
  MessageSquarePlus,
  Save,
  UserCheck,
  UserMinus,
  UserX,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import Modal from "@/app/Components/ui/Modals";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalTextArea from "@/app/Components/portal-ui/PortalTextArea";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import { formatSessionDateTime } from "@/Utils/formatSessionDate";

const STATUS_OPTIONS = [
  {
    value: "present",
    label: "Present",
    icon: UserCheck,
    activeClass: "border-emerald-300 bg-emerald-50 text-emerald-800",
  },
  {
    value: "absent",
    label: "Absent",
    icon: UserX,
    activeClass: "border-rose-300 bg-rose-50 text-rose-800",
  },
  {
    value: "approved_leave",
    label: "Approved Leave",
    icon: UserMinus,
    activeClass: "border-amber-300 bg-amber-50 text-amber-900",
  },
];

const WORKFLOW_STEPS = [
  { id: "scheduled", label: "Scheduled" },
  { id: "completed", label: "Completed" },
  { id: "submitted", label: "Submitted" },
  { id: "approved", label: "Admin Verified" },
  { id: "earnings", label: "Earnings (Phase 6)" },
];

function getStepIndex(attendanceStatus) {
  if (attendanceStatus === "approved") return 3;
  if (attendanceStatus === "submitted") return 2;
  return 1; // completed (draft & rejected stay at step 1 until submitted)
}

function buildInitialRows(session, attendance) {
  const students = Array.isArray(session?.students) ? session.students : [];
  const existingMap = new Map();
  for (const r of attendance?.records || []) {
    const sid = typeof r.student === "object" ? r.student._id : r.student;
    existingMap.set(String(sid), { status: r.status, remark: r.remark || "" });
  }
  return students.map((stu) => {
    const sid = typeof stu === "object" ? stu._id : stu;
    const prev = existingMap.get(String(sid));
    return {
      student: String(sid),
      fullName: typeof stu === "object" ? stu.fullName || "Student" : "Student",
      email: typeof stu === "object" ? stu.email || "" : "",
      status: prev?.status || "present",
      remark: prev?.remark || "",
    };
  });
}

function AttendanceFormBody({
  session,
  attendance,
  role,
  readOnly,
  onSubmit,
  onApprove,
  onReject,
  isSubmitting,
}) {
  const [rows, setRows] = useState(() => buildInitialRows(session, attendance));
  const [submissionNote, setSubmissionNote] = useState(attendance?.submissionNote || "");
  const [amendmentReason, setAmendmentReason] = useState("");
  const [reviewNote, setReviewNote] = useState("");
  const [showRejectBox, setShowRejectBox] = useState(false);
  const [showApproveConfirm, setShowApproveConfirm] = useState(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [historyOpenMobile, setHistoryOpenMobile] = useState(false);
  const [openRemarks, setOpenRemarks] = useState({});
  const confirmRef = useRef(null);
  const actionLockRef = useRef(false);

  useEffect(() => {
    if (!isSubmitting) {
      actionLockRef.current = false;
    }
  }, [isSubmitting]);

  const isAdmin = role === "admin";
  const isApproved = attendance?.status === "approved";
  const isRejected = attendance?.status === "rejected";
  const isSubmitted = attendance?.status === "submitted";
  const isDraft = attendance?.status === "draft";
  const lockedForTeacher = !isAdmin && (isApproved || isSubmitted);
  const effectiveReadOnly = readOnly || lockedForTeacher;

  const counts = useMemo(
    () => ({
      present: rows.filter((r) => r.status === "present").length,
      absent: rows.filter((r) => r.status === "absent").length,
      leave: rows.filter((r) => r.status === "approved_leave").length,
    }),
    [rows]
  );

  const activeStep = getStepIndex(attendance?.status);
  const history = Array.isArray(attendance?.history) ? [...attendance.history].reverse() : [];

  const updateRow = (studentId, patch) => {
    setRows((prev) =>
      prev.map((row) => (row.student === studentId ? { ...row, ...patch } : row))
    );
  };

  const markAllPresent = () => {
    setRows((prev) => prev.map((r) => ({ ...r, status: "present" })));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (isSubmitting || actionLockRef.current) return;
    const submitAction = e.nativeEvent?.submitter?.value || "submit";
    const saveAsDraft = submitAction === "draft";
    if (!isAdmin && !saveAsDraft && submitAction !== "confirm_submit" && !showSubmitConfirm) {
      setShowSubmitConfirm(true);
      setTimeout(() => {
        confirmRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 60);
      return;
    }
    if (isAdmin && isApproved && amendmentReason.trim().length < 3) {
      toast.error("Please provide an amendment reason (at least 3 characters).");
      return;
    }
    actionLockRef.current = true;
    onSubmit?.({
      sessionId: session._id,
      data: {
        records: rows.map((r) => ({
          student: r.student,
          status: r.status,
          remark: r.remark.trim(),
        })),
        submissionNote: submissionNote.trim(),
        ...(saveAsDraft ? { saveAsDraft: true } : {}),
        ...(isAdmin && isApproved ? { amendmentReason: amendmentReason.trim() } : {}),
      },
    });
  };

  const handleApproveConfirm = () => {
    if (isSubmitting || actionLockRef.current) return;
    actionLockRef.current = true;
    onApprove?.({ id: attendance._id, note: reviewNote.trim() });
  };

  const handleRejectConfirm = () => {
    if (isSubmitting || actionLockRef.current) return;
    if (reviewNote.trim().length < 3) {
      toast.error("Please provide a rejection reason (at least 3 characters).");
      return;
    }
    actionLockRef.current = true;
    onReject?.({ id: attendance._id, note: reviewNote.trim() });
  };

  const statusSummaryLabel = isApproved
    ? "Verified"
    : isSubmitted
      ? "Submitted"
      : isRejected
        ? "Rejected"
        : isDraft
          ? "Draft"
          : "Not submitted";
  const statusSummaryVariant = isApproved
    ? "active"
    : isSubmitted
      ? "scheduled"
      : isRejected
        ? "cancelled"
        : isDraft
          ? "draft"
          : "pending";

  return (
    <form
      id="attendance-modal-form"
      onSubmit={handleSave}
      className="space-y-4 sm:space-y-5 p-0 sm:p-6 overflow-y-auto"
    >
      {/* Mobile Compact Session Summary + 3-Col Tally (< 640px) */}
      <div className="sm:hidden space-y-3">
        <div className="rounded-2xl bg-slate-50/90 p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-xs font-medium text-slate-600">
              {session.teacher?.fullName ? `${session.teacher.fullName} · ` : ""}
              {rows.length} {rows.length === 1 ? "student" : "students"}
            </span>
            <PortalBadge variant={statusSummaryVariant} size="sm">
              {statusSummaryLabel}
            </PortalBadge>
          </div>
          {isRejected && (
            <p className="rounded-xl bg-rose-50 px-2.5 py-2 text-[11px] text-rose-800 break-words">
              <strong>Returned:</strong> {attendance.reviewNote || "Please update and resubmit."}
            </p>
          )}
          {isDraft && (
            <p className="rounded-xl bg-white px-2.5 py-2 text-[11px] text-slate-600">
              <strong>Draft:</strong> Saved privately. Submit when ready for admin review.
            </p>
          )}
          {lockedForTeacher && (
            <p
              className={`flex items-start gap-1.5 text-[11px] font-medium ${
                isApproved ? "text-emerald-800" : "text-blue-800"
              }`}
            >
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                {isApproved
                  ? "Verified by admin. Locked from teacher edits."
                  : "Submitted and locked pending review. Editable again only if rejected."}
              </span>
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="grid flex-1 grid-cols-3 gap-1.5 text-center">
            <div className="rounded-xl bg-emerald-50/90 py-1.5 px-1">
              <p className="text-sm font-bold text-emerald-800 tabular-nums leading-none">
                {counts.present}
              </p>
              <p className="mt-0.5 text-[10px] font-medium text-emerald-700">Present</p>
            </div>
            <div className="rounded-xl bg-amber-50/90 py-1.5 px-1">
              <p className="text-sm font-bold text-amber-800 tabular-nums leading-none">
                {counts.leave}
              </p>
              <p className="mt-0.5 text-[10px] font-medium text-amber-700">Leave</p>
            </div>
            <div className="rounded-xl bg-rose-50/90 py-1.5 px-1">
              <p className="text-sm font-bold text-rose-800 tabular-nums leading-none">
                {counts.absent}
              </p>
              <p className="mt-0.5 text-[10px] font-medium text-rose-700">Absent</p>
            </div>
          </div>
          {!effectiveReadOnly && rows.length > 0 && (
            <button
              type="button"
              onClick={markAllPresent}
              className="shrink-0 rounded-xl bg-slate-100 px-2.5 py-2 text-[11px] font-semibold text-slate-700 active:bg-slate-200 whitespace-nowrap"
            >
              All Present
            </button>
          )}
        </div>
      </div>

      {/* Desktop Workflow Progress Stepper (>= 640px) — preserved verbatim */}
      <div className="hidden sm:block rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
        <div className="flex flex-wrap items-center gap-y-2 gap-x-1.5 text-[11px]">
          {WORKFLOW_STEPS.map((step, idx) => {
            const done = idx <= activeStep;
            return (
              <div key={step.id} className="inline-flex items-center gap-1.5">
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-medium whitespace-nowrap ${
                    done
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-slate-200 bg-white text-slate-400"
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="h-3 w-3 shrink-0" />
                  ) : (
                    <Clock className="h-3 w-3 shrink-0" />
                  )}
                  {step.label}
                </span>
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <span className="text-slate-300">→</span>
                )}
              </div>
            );
          })}
        </div>
        {isRejected && (
          <p className="mt-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs text-rose-800 break-words">
            <strong>Returned for correction:</strong>{" "}
            {attendance.reviewNote || "Please update and resubmit."}
          </p>
        )}
        {isDraft && (
          <p className="mt-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600">
            <strong>Draft saved:</strong> Not yet submitted to admin. You can keep editing or submit when ready.
          </p>
        )}
        {lockedForTeacher && (
          <p
            className={`mt-2 inline-flex items-center gap-1.5 text-xs font-medium ${
              isApproved ? "text-emerald-800" : "text-blue-800"
            }`}
          >
            <Lock className="h-3.5 w-3.5 shrink-0" />
            {isApproved
              ? "Verified by admin. Locked from teacher edits."
              : "Submitted and locked pending admin verification. Editable again only if returned for correction."}
          </p>
        )}
      </div>

      {/* Desktop Summary & Quick Action (>= 640px) — preserved verbatim */}
      <div className="hidden sm:flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <PortalBadge variant="active" size="sm" dot={false}>
            Present: {counts.present}
          </PortalBadge>
          <PortalBadge variant="cancelled" size="sm" dot={false}>
            Absent: {counts.absent}
          </PortalBadge>
          <PortalBadge variant="pending" size="sm" dot={false}>
            Leave: {counts.leave}
          </PortalBadge>
        </div>
        {!effectiveReadOnly && rows.length > 0 && (
          <PortalButton variant="outline" size="sm" onClick={markAllPresent}>
            Mark all present
          </PortalButton>
        )}
      </div>

      {/* Student-wise Attendance Rows: hairline list on mobile, bordered cards on desktop */}
      {rows.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-4 text-center text-xs text-slate-500">
          No students are assigned to this session. You can still submit session attendance with a note.
        </div>
      ) : (
        <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-white overflow-hidden sm:overflow-visible sm:divide-y-0 sm:rounded-none sm:border-0 sm:bg-transparent sm:space-y-2.5">
          {rows.map((row) => {
            const remarkOpen = Boolean(openRemarks[row.student] || row.remark);
            return (
            <div
              key={row.student}
              className="p-3 space-y-2 sm:rounded-xl sm:border sm:border-slate-200/90 sm:bg-white sm:space-y-2.5"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center justify-between gap-2 min-w-0">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-yellow-100 text-[10px] font-bold text-yellow-900 sm:hidden">
                      {(row.fullName || "S").charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] sm:text-sm font-semibold text-slate-900">
                        {row.fullName}
                      </p>
                      {isAdmin && row.email && (
                        <p className="truncate text-[11px] text-slate-500">{row.email}</p>
                      )}
                    </div>
                  </div>
                  {!effectiveReadOnly && !remarkOpen && (
                    <button
                      type="button"
                      onClick={() =>
                        setOpenRemarks((prev) => ({ ...prev, [row.student]: true }))
                      }
                      aria-label={`Add remark for ${row.fullName}`}
                      className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full bg-slate-100 px-2 text-[10px] font-medium text-slate-600 sm:hidden"
                    >
                      <MessageSquarePlus className="h-3 w-3" />
                      Note
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-1.5 sm:flex sm:items-center">
                  {STATUS_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const active = row.status === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        disabled={effectiveReadOnly}
                        onClick={() => updateRow(row.student, { status: opt.value })}
                        className={`inline-flex min-h-[38px] sm:min-h-[32px] items-center justify-center gap-1 rounded-xl sm:rounded-lg border px-1.5 sm:px-2 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/70 disabled:cursor-not-allowed cursor-pointer ${
                          active
                            ? opt.activeClass
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">
                          {opt.value === "approved_leave" ? "Leave" : opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {!effectiveReadOnly ? (
                <div className={remarkOpen ? "block" : "hidden sm:block"}>
                  <PortalInput
                    aria-label={`Remark for ${row.fullName}`}
                    placeholder="Optional remark (e.g. joined late, medical leave)"
                    value={row.remark}
                    onChange={(e) => updateRow(row.student, { remark: e.target.value })}
                  />
                </div>
              ) : (
                row.remark && (
                  <p className="text-xs text-slate-600">
                    <span className="font-medium text-slate-500">Remark:</span> {row.remark}
                  </p>
                )
              )}
            </div>
            );
          })}
        </div>
      )}

      {/* Submission note */}
      {!effectiveReadOnly ? (
        <PortalTextArea
          label="Submission Note (optional)"
          name="submissionNote"
          rows={2}
          placeholder="Summary of class coverage or attendance notes..."
          value={submissionNote}
          onChange={(e) => setSubmissionNote(e.target.value)}
        />
      ) : (
        submissionNote && (
          <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3 text-xs text-slate-700">
            <span className="font-semibold text-slate-900">Submission note:</span>{" "}
            {submissionNote}
          </div>
        )
      )}

      {/* Mandatory amendment reason when admin edits already-verified attendance */}
      {isAdmin && isApproved && !readOnly && (
        <PortalInput
          label="Amendment Reason (required to modify verified attendance)"
          name="amendmentReason"
          required
          placeholder="Explain why verified attendance is being changed (resets verification)..."
          value={amendmentReason}
          onChange={(e) => setAmendmentReason(e.target.value)}
        />
      )}

      {/* Admin review controls for submitted records */}
      {isAdmin && isSubmitted && onApprove && onReject && (
        <div className="rounded-xl border border-yellow-200 bg-yellow-50/50 p-3.5 space-y-3">
          <p className="text-xs font-semibold text-slate-900">Admin Verification</p>
          <PortalTextArea
            label={showRejectBox ? "Rejection Reason (required)" : "Review Note (optional)"}
            name="reviewNote"
            rows={2}
            placeholder={
              showRejectBox
                ? "Explain what needs correction before resubmission..."
                : "Optional verification comment..."
            }
            value={reviewNote}
            onChange={(e) => setReviewNote(e.target.value)}
          />
          {showApproveConfirm && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/90 p-3 text-xs text-emerald-950 space-y-2">
              <p className="font-semibold">Confirm attendance approval?</p>
              <div className="space-y-0.5 text-emerald-900">
                <p>
                  <span className="font-medium">Session:</span> {session.title}
                </p>
                {session.startAt && (
                  <p>
                    <span className="font-medium">Date &amp; time:</span>{" "}
                    {formatSessionDateTime(session.startAt, session.timezone)} ·{" "}
                    {session.durationMinutes || 60} min
                  </p>
                )}
                <p>
                  <span className="font-medium">Students:</span> {rows.length}{" "}
                  {rows.length === 1 ? "student" : "students"} ({counts.present} present ·{" "}
                  {counts.leave} leave · {counts.absent} absent)
                </p>
              </div>
              <p className="text-[11px] text-emerald-800">
                Approving locks teacher edits and marks this session eligible for Phase 6 earnings review (not payment yet).
              </p>
            </div>
          )}
          <div className="flex flex-wrap items-center gap-2">
            {!showApproveConfirm ? (
              <PortalButton
                variant="secondary"
                size="sm"
                icon={CheckCircle2}
                disabled={isSubmitting}
                onClick={() => {
                  setShowRejectBox(false);
                  setShowApproveConfirm(true);
                }}
              >
                Approve &amp; Verify
              </PortalButton>
            ) : (
              <>
                <PortalButton
                  variant="secondary"
                  size="sm"
                  icon={CheckCircle2}
                  isLoading={isSubmitting}
                  disabled={isSubmitting}
                  onClick={handleApproveConfirm}
                >
                  Confirm Approval
                </PortalButton>
                <PortalButton
                  variant="outline"
                  size="sm"
                  disabled={isSubmitting}
                  onClick={() => setShowApproveConfirm(false)}
                >
                  Cancel
                </PortalButton>
              </>
            )}
            {!showApproveConfirm && !showRejectBox ? (
              <PortalButton
                variant="dangerOutline"
                size="sm"
                icon={XCircle}
                disabled={isSubmitting}
                onClick={() => {
                  setShowApproveConfirm(false);
                  setShowRejectBox(true);
                }}
              >
                Reject…
              </PortalButton>
            ) : !showApproveConfirm ? (
              <>
                <PortalButton
                  variant="danger"
                  size="sm"
                  icon={XCircle}
                  isLoading={isSubmitting}
                  disabled={isSubmitting}
                  onClick={handleRejectConfirm}
                >
                  Confirm Rejection
                </PortalButton>
                <PortalButton
                  variant="outline"
                  size="sm"
                  disabled={isSubmitting}
                  onClick={() => setShowRejectBox(false)}
                >
                  Cancel
                </PortalButton>
              </>
            ) : null}
          </div>
        </div>
      )}

      {/* Teacher Two-Step Submit Confirmation */}
      {!isAdmin && !effectiveReadOnly && showSubmitConfirm && (
        <div
          ref={confirmRef}
          className="rounded-2xl sm:rounded-xl border border-yellow-300/80 bg-yellow-50/90 p-3.5 space-y-2.5 text-xs text-slate-900"
        >
          <p className="font-semibold">
            {isRejected ? "Confirm attendance resubmission?" : "Confirm attendance submission?"}
          </p>
          <p className="text-slate-700 leading-relaxed">
            <strong className="font-medium">{session.title}</strong> · {rows.length}{" "}
            {rows.length === 1 ? "student" : "students"} ({counts.present} present ·{" "}
            {counts.leave} leave · {counts.absent} absent). Once submitted, editing locks
            until admin reviews it.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <PortalButton
              type="submit"
              name="submitAction"
              value="confirm_submit"
              variant="secondary"
              size="sm"
              icon={Save}
              isLoading={isSubmitting}
              disabled={isSubmitting}
              className="flex-1 sm:flex-none min-h-[40px] sm:min-h-[34px] rounded-xl sm:rounded-lg"
            >
              {isRejected ? "Confirm Resubmit" : "Confirm Submit"}
            </PortalButton>
            <PortalButton
              variant="outline"
              size="sm"
              disabled={isSubmitting}
              onClick={() => setShowSubmitConfirm(false)}
              className="min-h-[40px] sm:min-h-[34px] rounded-xl sm:rounded-lg"
            >
              Cancel
            </PortalButton>
          </div>
        </div>
      )}

      {/* Immutable Audit Trail (collapsible on mobile, always expanded on desktop) */}
      {history.length > 0 && (
        <div className="space-y-2 border-t border-slate-100 pt-3.5 sm:pt-4">
          <button
            type="button"
            onClick={() => setHistoryOpenMobile((p) => !p)}
            className="flex w-full items-center justify-between text-left sm:hidden"
          >
            <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <History className="h-3.5 w-3.5" />
              Audit History ({history.length})
            </span>
            <ChevronDown
              className={`h-4 w-4 text-slate-400 transition-transform ${
                historyOpenMobile ? "rotate-180" : ""
              }`}
            />
          </button>
          <h3 className="hidden sm:flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <History className="h-3.5 w-3.5" />
            Audit History ({history.length})
          </h3>
          <div className={`${historyOpenMobile ? "block" : "hidden"} sm:block space-y-2`}>
            {history.map((entry, idx) => (
              <div
                key={`${entry.at}-${idx}`}
                className="rounded-lg border border-slate-200/80 bg-slate-50/70 px-3 py-2 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold capitalize text-slate-900">
                    {entry.action} ·{" "}
                    <span className="font-normal text-slate-600">
                      {entry.actor?.fullName || "User"} ({entry.actorRole})
                    </span>
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {formatSessionDateTime(entry.at, session?.timezone)}
                  </span>
                </div>
                {entry.previousStatus && (
                  <p className="mt-0.5 text-[11px] text-slate-500 capitalize">
                    Status: {entry.previousStatus} → {entry.newStatus}
                  </p>
                )}
                {entry.note && (
                  <p className="mt-1 text-slate-700 break-words">{entry.note}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </form>
  );
}

export default function AttendanceModal({
  isOpen,
  onClose,
  session,
  attendance = null,
  role = "teacher",
  readOnly = false,
  onSubmit,
  onApprove,
  onReject,
  isSubmitting = false,
}) {
  const isAdmin = role === "admin";
  const lockedForTeacher =
    !isAdmin &&
    (attendance?.status === "approved" || attendance?.status === "submitted");
  const canSave = !readOnly && !lockedForTeacher && Boolean(onSubmit);
  const canSaveDraft = canSave && (!attendance || attendance.status === "draft");

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title={session?.title ? `Attendance · ${session.title}` : "Attendance"}
      subtitle={
        session?.startAt
          ? `${formatSessionDateTime(session.startAt, session.timezone)} · ${session.durationMinutes || 60} min`
          : ""
      }
      actions={
        <div className="flex w-full items-center gap-2 sm:w-auto sm:flex-wrap sm:justify-end">
          <span className="hidden sm:inline-flex">
            <PortalButton
              variant="outline"
              size="sm"
              disabled={isSubmitting}
              onClick={onClose}
              className="min-h-[34px] rounded-lg"
            >
              Close
            </PortalButton>
          </span>
          {canSaveDraft && (
            <PortalButton
              type="submit"
              name="submitAction"
              value="draft"
              form="attendance-modal-form"
              variant="outline"
              size="sm"
              disabled={isSubmitting}
              className="flex-1 min-h-[44px] rounded-xl sm:flex-none sm:min-h-[34px] sm:rounded-lg"
            >
              Save Draft
            </PortalButton>
          )}
          {canSave && (
            <PortalButton
              type="submit"
              name="submitAction"
              value="submit"
              form="attendance-modal-form"
              variant="secondary"
              size="sm"
              icon={Save}
              isLoading={isSubmitting}
              disabled={isSubmitting}
              className="flex-1 min-h-[44px] rounded-xl sm:flex-none sm:min-h-[34px] sm:rounded-lg"
            >
              {attendance?.status === "rejected" ? (
                <>
                  <span className="sm:hidden">Resubmit</span>
                  <span className="hidden sm:inline">Resubmit Attendance</span>
                </>
              ) : attendance && attendance.status !== "draft" ? (
                "Save Update"
              ) : (
                <>
                  <span className="sm:hidden">Submit</span>
                  <span className="hidden sm:inline">Submit Attendance</span>
                </>
              )}
            </PortalButton>
          )}
        </div>
      }
    >
      {isOpen && session && (
        <AttendanceFormBody
          key={`${session._id}-${attendance?.version || 0}-${attendance?.status || "new"}`}
          session={session}
          attendance={attendance}
          role={role}
          readOnly={readOnly}
          onSubmit={onSubmit}
          onApprove={onApprove}
          onReject={onReject}
          isSubmitting={isSubmitting}
        />
      )}
    </Modal>
  );
}
