"use client";

import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  User,
  UserCheck,
  UserMinus,
  UserX,
} from "lucide-react";
import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalStatCard from "@/app/Components/portal-ui/PortalStatCard";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalProgressBar from "@/app/Components/portal-ui/PortalProgressBar";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";
import { useStudentAttendance } from "@/Hooks/useAttendance";
import {
  formatSessionDate,
  formatSessionTimeRange,
} from "@/Utils/formatSessionDate";

const RECORD_META = {
  present: { label: "Present", variant: "active" },
  absent: { label: "Absent", variant: "cancelled" },
  approved_leave: { label: "Approved Leave", variant: "pending" },
};

export default function StudentAttendance() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const { data, isLoading } = useStudentAttendance({
    status: statusFilter,
    ...(dateFrom ? { dateFrom } : {}),
    ...(dateTo ? { dateTo } : {}),
  });

  const stats = data?.stats || {
    totalSessions: 0,
    present: 0,
    absent: 0,
    approvedLeave: 0,
    verifiedCount: 0,
    attendancePercentage: 0,
  };
  const items = data?.items || [];

  return (
    <div className="space-y-5 pb-10 min-w-0">
      <PortalPageHeader
        title="My Attendance"
        description="Track your personal class attendance percentage and session-by-session history."
        breadcrumbs={[
          { label: "Dashboard", href: "/student-profile/dashboard" },
          { label: "My Attendance" },
        ]}
      />

      <PortalCard className="p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Overall Attendance
            </p>
            <p className="mt-0.5 text-3xl font-bold text-slate-900 tabular-nums">
              {stats.attendancePercentage}%
            </p>
          </div>
          <PortalBadge variant="yellow" size="sm" dot={false}>
            {stats.verifiedCount} verified record{stats.verifiedCount === 1 ? "" : "s"}
          </PortalBadge>
        </div>
        <PortalProgressBar progress={stats.attendancePercentage} showPercentage={false} />
        <p className="text-xs text-slate-500">
          Calculated as (Present + Approved Leave) ÷ Total Recorded Sessions.
        </p>
      </PortalCard>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <PortalStatCard
          title="Recorded"
          value={stats.totalSessions}
          colorScheme="blue"
          icon={<ClipboardCheck className="h-4 w-4" />}
        />
        <PortalStatCard
          title="Present"
          value={stats.present}
          colorScheme="emerald"
          icon={<UserCheck className="h-4 w-4" />}
        />
        <PortalStatCard
          title="Approved Leave"
          value={stats.approvedLeave}
          colorScheme="orange"
          icon={<UserMinus className="h-4 w-4" />}
        />
        <PortalStatCard
          title="Absent"
          value={stats.absent}
          colorScheme="rose"
          icon={<UserX className="h-4 w-4" />}
        />
      </div>

      <PortalCard className="p-0">
        <div className="grid grid-cols-1 gap-3 border-b border-slate-200/80 bg-slate-50/40 p-3 sm:grid-cols-3 sm:p-4 rounded-t-xl">
          <PortalSelect
            label="Attendance Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All statuses</option>
            <option value="present">Present</option>
            <option value="absent">Absent</option>
            <option value="approved_leave">Approved Leave</option>
          </PortalSelect>
          <PortalInput
            label="From Date"
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
          />
          <PortalInput
            label="To Date"
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
          />
        </div>

        <div className="p-3 sm:p-4 space-y-3">
          {isLoading ? (
            <div className="space-y-3">
              <PortalSkeleton type="card" />
              <PortalSkeleton type="card" />
            </div>
          ) : items.length === 0 ? (
            <PortalEmptyState
              icon={CheckCircle2}
              title="No attendance records yet"
              description="After your teacher marks attendance for completed classes, your history will appear here."
            />
          ) : (
            items.map((item) => {
              const sess = item.session || {};
              const rec = item.myRecord;
              const meta = RECORD_META[rec?.status] || {
                label: "Pending",
                variant: "default",
              };
              return (
                <article
                  key={item._id}
                  className="rounded-xl border border-slate-200/90 bg-white p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-slate-900 break-words">
                      {sess.title || "Class Session"}
                    </h3>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <PortalBadge variant={meta.variant} size="sm">
                        {meta.label}
                      </PortalBadge>
                      {item.verificationStatus === "approved" && (
                        <PortalBadge variant="default" size="sm" dot={false}>
                          Verified
                        </PortalBadge>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 text-xs text-slate-600 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      {formatSessionDate(sess.startAt || item.sessionStartAt, sess.timezone)}
                      {" · "}
                      {formatSessionTimeRange(sess.startAt, sess.endAt, sess.timezone)}
                    </span>
                    {sess.teacher?.fullName && (
                      <span className="inline-flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        {sess.teacher.fullName}
                      </span>
                    )}
                    {sess.course?.title && (
                      <span className="inline-flex items-center gap-1.5 text-slate-500">
                        <GraduationCap className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        {sess.course.title}
                      </span>
                    )}
                  </div>
                  {rec?.remark && (
                    <p className="text-xs text-slate-600 break-words">
                      <strong className="font-medium text-slate-500">Note:</strong> {rec.remark}
                    </p>
                  )}
                </article>
              );
            })
          )}
        </div>
      </PortalCard>
    </div>
  );
}
