"use client";

import { useCallback, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  GraduationCap,
  Lock,
  Users,
  XCircle,
} from "lucide-react";
import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalStatCard from "@/app/Components/portal-ui/PortalStatCard";
import PortalTabs from "@/app/Components/portal-ui/PortalTabs";
import MobileSegmentedControl from "@/app/Components/portal-ui/MobileSegmentedControl";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";
import AttendanceModal from "@/app/Components/attendance/AttendanceModal";
import AttendanceQueryOpener from "@/app/Components/attendance/AttendanceQueryOpener";
import {
  useSubmitAttendance,
  useTeacherAttendance,
} from "@/Hooks/useAttendance";
import {
  formatSessionDate,
  formatSessionTimeRange,
} from "@/Utils/formatSessionDate";

const STATUS_META = {
  not_submitted: { label: "Action needed", variant: "pending" },
  draft: { label: "Draft", variant: "default" },
  submitted: { label: "Submitted", variant: "scheduled" },
  approved: { label: "Verified", variant: "active" },
  rejected: { label: "Needs Correction", variant: "cancelled" },
};

export default function TeacherAttendance() {
  const [statusTab, setStatusTab] = useState("all");
  const [activeTarget, setActiveTarget] = useState(null); // { session, attendance }
  const handleQueryResolved = useCallback((target) => {
    setActiveTarget(target);
  }, []);

  const { data, isLoading } = useTeacherAttendance({ status: statusTab });
  const submitMutation = useSubmitAttendance(() => setActiveTarget(null));

  const stats = data?.stats || {
    completedSessions: 0,
    awaitingSubmission: 0,
    submitted: 0,
    approved: 0,
    rejected: 0,
    earningsEligible: 0,
  };
  const items = data?.items || [];

  const tabs = [
    { id: "all", label: "All", count: stats.completedSessions },
    { id: "not_submitted", label: "To Submit", count: stats.awaitingSubmission },
    { id: "rejected", label: "Rejected", count: stats.rejected },
    { id: "submitted", label: "Pending Review", count: stats.submitted },
    { id: "approved", label: "Verified", count: stats.approved },
  ];

  return (
    <div className="space-y-3.5 sm:space-y-5 pb-10 min-w-0">
      {/* Compact Mobile Header & Segmented Control (< 640px) */}
      <div className="sm:hidden space-y-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 leading-tight">
            Attendance
          </h1>
          <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
            {stats.awaitingSubmission} to submit · {stats.submitted} pending · {stats.approved} verified
          </p>
        </div>

        <MobileSegmentedControl
          layoutId="teacher-att-seg"
          value={["not_submitted", "submitted", "approved"].includes(statusTab) ? statusTab : ""}
          onChange={setStatusTab}
          options={[
            { id: "not_submitted", label: "To Submit", count: stats.awaitingSubmission },
            { id: "submitted", label: "Pending", count: stats.submitted },
            { id: "approved", label: "Verified", count: stats.approved },
          ]}
        />

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setStatusTab("all")}
            className={`inline-flex min-h-[34px] shrink-0 items-center rounded-full px-3 text-xs font-medium whitespace-nowrap ${
              statusTab === "all"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 active:bg-slate-200"
            }`}
          >
            All ({stats.completedSessions})
          </button>
          <button
            type="button"
            onClick={() => setStatusTab("rejected")}
            className={`inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-medium whitespace-nowrap ${
              statusTab === "rejected"
                ? "bg-rose-600 text-white"
                : stats.rejected > 0
                  ? "bg-rose-50 text-rose-700"
                  : "bg-slate-100 text-slate-700 active:bg-slate-200"
            }`}
          >
            Rejected ({stats.rejected})
          </button>
        </div>
      </div>

      {/* Approved Desktop Header & Stat Cards (>= 640px) — preserved verbatim */}
      <div className="hidden sm:block space-y-5">
      <PortalPageHeader
        title="Attendance"
        description="Submit attendance for your completed classes. Sessions become eligible for Phase 6 earnings after admin verification."
        breadcrumbs={[
          { label: "Dashboard", href: "/teacher-profile/dashboard" },
          { label: "Attendance" },
        ]}
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <PortalStatCard
          title="To Submit"
          value={stats.awaitingSubmission}
          colorScheme="orange"
          icon={<ClipboardCheck className="h-4 w-4" />}
        />
        <PortalStatCard
          title="Pending Review"
          value={stats.submitted}
          colorScheme="blue"
          icon={<Clock className="h-4 w-4" />}
        />
        <PortalStatCard
          title="Verified"
          value={stats.approved}
          colorScheme="emerald"
          icon={<CheckCircle2 className="h-4 w-4" />}
        />
        <PortalStatCard
          title="Rejected"
          value={stats.rejected}
          colorScheme="rose"
          icon={<XCircle className="h-4 w-4" />}
        />
      </div>
      </div>

      {/* Desktop PortalCard wrapper kept verbatim; flat borderless flow on mobile */}
      <div className="sm:rounded-xl sm:border sm:border-slate-200/90 sm:bg-white sm:shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div className="hidden sm:block relative rounded-t-xl px-2 pt-1.5 sm:px-4 sm:pt-2">
          <PortalTabs
            tabs={tabs}
            activeTab={statusTab}
            className="pr-8 sm:pr-0"
            onChange={setStatusTab}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-2 top-1.5 bottom-px w-10 bg-gradient-to-l from-white via-white/80 to-transparent lg:hidden"
          />
        </div>

        <div className="sm:p-4 space-y-3">
          {isLoading ? (
            <div className="space-y-3">
              <PortalSkeleton type="card" />
              <PortalSkeleton type="card" />
            </div>
          ) : items.length === 0 ? (
            <PortalEmptyState
              icon={ClipboardCheck}
              title="No completed sessions here"
              description="Once you mark a class session as completed, submit attendance here for admin verification."
            />
          ) : (
            items.map(({ session, attendance }) => {
              const meta =
                STATUS_META[session.attendanceStatus] || STATUS_META.not_submitted;
              const isApproved = session.attendanceStatus === "approved";
              const isSubmitted = session.attendanceStatus === "submitted";
              const isRejected = session.attendanceStatus === "rejected";
              const isDraft = session.attendanceStatus === "draft";
              const isMissing = session.attendanceStatus === "not_submitted";

              return (
                <article
                  key={session._id}
                  className={`rounded-xl border border-slate-200/90 bg-white p-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between ${
                    isRejected
                      ? "border-l-[3px] border-l-rose-500"
                      : isMissing
                        ? "border-l-[3px] border-l-amber-400"
                        : isApproved
                          ? "border-l-[3px] border-l-emerald-500"
                          : ""
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[15px] font-semibold text-slate-900 break-words">
                        {session.title}
                      </h3>
                      <PortalBadge variant={meta.variant} size="sm">
                        {meta.label}
                      </PortalBadge>
                      {isSubmitted && (
                        <PortalBadge variant="scheduled" size="sm" dot={false}>
                          <Lock className="mr-1 inline h-2.5 w-2.5" />
                          Locked
                        </PortalBadge>
                      )}
                      {isApproved && (
                        <PortalBadge variant="yellow" size="sm" dot={false}>
                          <Lock className="mr-1 inline h-2.5 w-2.5" />
                          Eligible
                        </PortalBadge>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5 text-xs text-slate-600 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
                      <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        {formatSessionDate(session.startAt, session.timezone)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        {formatSessionTimeRange(
                          session.startAt,
                          session.endAt,
                          session.timezone
                        )}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        {(session.students || []).length}{" "}
                        {(session.students || []).length === 1 ? "student" : "students"}
                      </span>
                      {session.course?.title && (
                        <span className="inline-flex items-center gap-1.5 text-slate-500">
                          <GraduationCap className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          {session.course.title}
                        </span>
                      )}
                    </div>

                    {isRejected && attendance?.reviewNote && (
                      <p className="rounded-lg border border-rose-200 bg-rose-50/70 px-3 py-1.5 text-xs text-rose-800 break-words">
                        <strong>Reason:</strong> {attendance.reviewNote}
                      </p>
                    )}
                  </div>

                  <PortalButton
                    variant={isMissing || isRejected || isDraft ? "secondary" : "outline"}
                    size="sm"
                    className="w-full min-h-[42px] rounded-xl sm:rounded-lg sm:w-auto sm:min-h-[34px] shrink-0"
                    onClick={() => setActiveTarget({ session, attendance })}
                  >
                    {isMissing
                      ? "Submit Attendance"
                      : isDraft
                        ? "Edit Draft"
                        : isRejected
                          ? "Resubmit"
                          : isApproved
                            ? "View Verified"
                            : "View Submitted"}
                  </PortalButton>
                </article>
              );
            })
          )}
        </div>
      </div>

      <AttendanceQueryOpener onResolved={handleQueryResolved} />

      <AttendanceModal
        isOpen={Boolean(activeTarget)}
        onClose={() => setActiveTarget(null)}
        session={activeTarget?.session}
        attendance={activeTarget?.attendance}
        role="teacher"
        isSubmitting={submitMutation.isPending}
        onSubmit={(payload) => submitMutation.mutate(payload)}
      />
    </div>
  );
}
