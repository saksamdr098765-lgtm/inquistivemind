"use client";

import { useCallback, useMemo, useState } from "react";
import {
  BarChart3,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Filter,
  GraduationCap,
  Layers,
  RotateCcw,
  Search,
  User,
  Users,
  XCircle,
} from "lucide-react";
import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalStatCard from "@/app/Components/portal-ui/PortalStatCard";
import PortalTabs from "@/app/Components/portal-ui/PortalTabs";
import MobileBottomSheet from "@/app/Components/portal-ui/MobileBottomSheet";
import MobileSegmentedControl from "@/app/Components/portal-ui/MobileSegmentedControl";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";
import PortalPagination from "@/app/Components/portal-ui/PortalPagination";
import PortalProgressBar from "@/app/Components/portal-ui/PortalProgressBar";
import AttendanceModal from "@/app/Components/attendance/AttendanceModal";
import AttendanceQueryOpener from "@/app/Components/attendance/AttendanceQueryOpener";
import { useAdminSessionFormOptions } from "@/Hooks/useClassSessions";
import {
  useAdminAttendanceReports,
  useAdminAttendances,
  useAdminPendingAttendanceSessions,
  useReviewAttendance,
  useSubmitAttendance,
} from "@/Hooks/useAttendance";
import useDebounce from "@/Hooks/useDebounce";
import {
  formatSessionDate,
  formatSessionTimeRange,
} from "@/Utils/formatSessionDate";

const STATUS_BADGE = {
  submitted: { label: "Pending Review", variant: "pending" },
  approved: { label: "Verified", variant: "active" },
  rejected: { label: "Rejected", variant: "cancelled" },
};

export default function AdminAttendancePage() {
  const [activeTab, setActiveTab] = useState("submitted");
  const [searchInput, setSearchInput] = useState("");
  const [teacherFilter, setTeacherFilter] = useState("all");
  const [studentFilter, setStudentFilter] = useState("all");
  const [courseFilter, setCourseFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);

  const [modalTarget, setModalTarget] = useState(null); // { session, attendance }
  const handleQueryResolved = useCallback((target) => {
    setModalTarget(target);
  }, []);

  const debouncedSearch = useDebounce(searchInput, 300);

  const baseFilterParams = useMemo(() => {
    const p = {};
    if (teacherFilter !== "all") p.teacher = teacherFilter;
    if (studentFilter !== "all") p.student = studentFilter;
    if (courseFilter !== "all") p.course = courseFilter;
    if (dateFrom) p.dateFrom = dateFrom;
    if (dateTo) p.dateTo = dateTo;
    return p;
  }, [teacherFilter, studentFilter, courseFilter, dateFrom, dateTo]);

  const listParams = useMemo(() => {
    const p = { ...baseFilterParams, page, limit: 15 };
    if (["submitted", "approved", "rejected"].includes(activeTab)) p.status = activeTab;
    if (debouncedSearch.trim()) p.search = debouncedSearch.trim();
    return p;
  }, [baseFilterParams, activeTab, page, debouncedSearch]);

  const { data: options } = useAdminSessionFormOptions(true);
  const safeOptions = options || { teachers: [], students: [], courses: [] };

  const { data: listData, isLoading: listLoading } = useAdminAttendances(listParams, {
    enabled: !["awaiting", "reports"].includes(activeTab),
  });
  const { data: pendingData, isLoading: pendingLoading } =
    useAdminPendingAttendanceSessions(
      { ...baseFilterParams, page, limit: 15 },
      { enabled: activeTab === "awaiting" }
    );
  const { data: reportsData, isLoading: reportsLoading } = useAdminAttendanceReports(
    baseFilterParams,
    { enabled: activeTab === "reports" }
  );

  const submitMutation = useSubmitAttendance(() => setModalTarget(null));
  const reviewMutation = useReviewAttendance(() => setModalTarget(null));

  const summary = listData?.summary ||
    pendingData?.summary || {
      submitted: 0,
      approved: 0,
      rejected: 0,
      awaitingSubmission: 0,
      earningsEligible: 0,
    };

  const attendances = listData?.attendances || [];
  const awaitingSessions = pendingData?.sessions || [];
  const pagination =
    activeTab === "awaiting"
      ? pendingData?.pagination || { page: 1, totalPages: 1, total: 0 }
      : listData?.pagination || { page: 1, totalPages: 1, total: 0 };

  const tabs = [
    { id: "submitted", label: "Pending Review", icon: Clock, count: summary.submitted },
    { id: "approved", label: "Verified", icon: CheckCircle2, count: summary.approved },
    { id: "rejected", label: "Rejected", icon: XCircle, count: summary.rejected },
    { id: "awaiting", label: "Awaiting Submit", icon: ClipboardCheck, count: summary.awaitingSubmission },
    { id: "reports", label: "Reports", icon: BarChart3 },
    { id: "all", label: "All", icon: Layers },
  ];

  const activeFilterCount = [
    Boolean(searchInput.trim()),
    teacherFilter !== "all",
    studentFilter !== "all",
    courseFilter !== "all",
    Boolean(dateFrom),
    Boolean(dateTo),
  ].filter(Boolean).length;

  const resetFilters = () => {
    setSearchInput("");
    setTeacherFilter("all");
    setStudentFilter("all");
    setCourseFilter("all");
    setDateFrom("");
    setDateTo("");
    setPage(1);
  };

  const overview = reportsData?.overview || {};
  const perStudent = reportsData?.perStudent || [];
  const perTeacher = reportsData?.perTeacher || [];

  return (
    <div className="space-y-3.5 sm:space-y-5 pb-10 min-w-0">
      {/* Compact Mobile Header, Segmented Control & Filter Trigger (< 640px) */}
      <div className="sm:hidden space-y-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 leading-tight">
            Attendance
          </h1>
          <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
            {summary.submitted} review · {summary.approved} verified · {summary.awaitingSubmission} awaiting
          </p>
        </div>

        <MobileSegmentedControl
          layoutId="admin-att-seg"
          value={["submitted", "approved", "rejected"].includes(activeTab) ? activeTab : ""}
          onChange={(tab) => {
            setActiveTab(tab);
            setPage(1);
          }}
          options={[
            { id: "submitted", label: "Review", count: summary.submitted },
            { id: "approved", label: "Verified", count: summary.approved },
            { id: "rejected", label: "Rejected", count: summary.rejected },
          ]}
        />

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => {
              setActiveTab("awaiting");
              setPage(1);
            }}
            className={`inline-flex min-h-[34px] shrink-0 items-center rounded-full px-3 text-xs font-medium whitespace-nowrap ${
              activeTab === "awaiting"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 active:bg-slate-200"
            }`}
          >
            Awaiting ({summary.awaitingSubmission})
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab("reports");
              setPage(1);
            }}
            className={`inline-flex min-h-[34px] shrink-0 items-center rounded-full px-3 text-xs font-medium whitespace-nowrap ${
              activeTab === "reports"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 active:bg-slate-200"
            }`}
          >
            Reports
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab("all");
              setPage(1);
            }}
            className={`inline-flex min-h-[34px] shrink-0 items-center rounded-full px-3 text-xs font-medium whitespace-nowrap ${
              activeTab === "all"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 active:bg-slate-200"
            }`}
          >
            All
          </button>
        </div>

        <div className="flex items-center gap-2">
          {activeTab !== "reports" && activeTab !== "awaiting" ? (
            <div className="min-w-0 flex-1">
              <PortalInput
                icon={Search}
                aria-label="Search session title"
                placeholder="Search session..."
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  setPage(1);
                }}
              />
            </div>
          ) : (
            <div className="flex-1 text-xs font-medium text-slate-500">
              {activeTab === "reports" ? "Summary reports" : "Missing submissions"}
            </div>
          )}
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            aria-label="Open filters"
            className={`relative flex h-[40px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap ${
              activeFilterCount > 0
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-700 active:bg-slate-50"
            }`}
          >
            <Filter className="h-3.5 w-3.5 shrink-0" />
            <span>Filter</span>
            {activeFilterCount > 0 && (
              <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-yellow-400 px-1 text-[10px] font-bold text-slate-950 tabular-nums">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Approved Desktop Header & Stat Cards (>= 640px) — preserved verbatim */}
      <div className="hidden sm:block space-y-5">
      <PortalPageHeader
        title="Attendance & Verification"
        description="Review teacher-submitted attendance, verify completed sessions for Phase 6 earnings eligibility, and monitor attendance rates."
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Attendance" },
        ]}
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <PortalStatCard
          title="Pending Review"
          value={summary.submitted}
          colorScheme="orange"
          icon={<Clock className="h-4 w-4" />}
        />
        <PortalStatCard
          title="Verified"
          value={summary.approved}
          colorScheme="emerald"
          icon={<CheckCircle2 className="h-4 w-4" />}
        />
        <PortalStatCard
          title="Rejected"
          value={summary.rejected}
          colorScheme="rose"
          icon={<XCircle className="h-4 w-4" />}
        />
        <PortalStatCard
          title="Awaiting Submit"
          value={summary.awaitingSubmission}
          colorScheme="blue"
          icon={<ClipboardCheck className="h-4 w-4" />}
        />
        <div className="col-span-2 lg:col-span-1">
          <PortalStatCard
            title="Earnings Eligible"
            value={summary.earningsEligible}
            colorScheme="yellow"
            icon={<CheckCircle2 className="h-4 w-4" />}
          />
        </div>
      </div>
      </div>

      {/* Desktop PortalCard wrapper kept verbatim; flat borderless flow on mobile */}
      <div className="sm:rounded-xl sm:border sm:border-slate-200/90 sm:bg-white sm:shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div className="hidden sm:block relative rounded-t-xl px-2 pt-1.5 sm:px-4 sm:pt-2">
          <PortalTabs
            tabs={tabs}
            activeTab={activeTab}
            className="pr-8 sm:pr-0"
            onChange={(tab) => {
              setActiveTab(tab);
              setPage(1);
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-2 top-1.5 bottom-px w-10 bg-gradient-to-l from-white via-white/80 to-transparent lg:hidden"
          />
        </div>

        {/* Desktop Search & Filters */}
        <div className="hidden sm:block space-y-3 border-b border-slate-200/80 bg-slate-50/40 p-3 sm:p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            {activeTab !== "reports" && activeTab !== "awaiting" && (
              <div className="flex-1 min-w-0">
                <PortalInput
                  icon={Search}
                  aria-label="Search session title"
                  placeholder="Search session title..."
                  value={searchInput}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    setPage(1);
                  }}
                />
              </div>
            )}
            <div className="flex items-center gap-2 shrink-0">
              <PortalButton
                variant={showFilters ? "secondary" : "outline"}
                size="sm"
                icon={Filter}
                className="flex-1 min-h-[40px] sm:flex-none sm:min-h-[36px]"
                onClick={() => setShowFilters((p) => !p)}
              >
                {activeFilterCount > 0 ? `Filters (${activeFilterCount})` : "Filters"}
              </PortalButton>
              {activeFilterCount > 0 && (
                <PortalButton
                  variant="ghost"
                  size="sm"
                  icon={RotateCcw}
                  className="min-h-[40px] sm:min-h-[36px]"
                  onClick={resetFilters}
                >
                  Reset
                </PortalButton>
              )}
            </div>
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2 lg:grid-cols-3">
              <PortalSelect
                label="Teacher"
                value={teacherFilter}
                onChange={(e) => {
                  setTeacherFilter(e.target.value);
                  setPage(1);
                }}
              >
                <option value="all">All teachers</option>
                {safeOptions.teachers.map((t) => (
                  <option key={t._id} value={t._id}>
                    {t.fullName}
                  </option>
                ))}
              </PortalSelect>

              {activeTab !== "awaiting" && (
                <PortalSelect
                  label="Student"
                  value={studentFilter}
                  onChange={(e) => {
                    setStudentFilter(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="all">All students</option>
                  {safeOptions.students.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.fullName}
                    </option>
                  ))}
                </PortalSelect>
              )}

              <PortalSelect
                label="Course"
                value={courseFilter}
                onChange={(e) => {
                  setCourseFilter(e.target.value);
                  setPage(1);
                }}
              >
                <option value="all">All courses</option>
                {safeOptions.courses.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.title}
                  </option>
                ))}
              </PortalSelect>

              <PortalInput
                label="From Date"
                type="date"
                value={dateFrom}
                onChange={(e) => {
                  setDateFrom(e.target.value);
                  setPage(1);
                }}
              />
              <PortalInput
                label="To Date"
                type="date"
                value={dateTo}
                onChange={(e) => {
                  setDateTo(e.target.value);
                  setPage(1);
                }}
              />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="sm:p-4 space-y-4">
          {activeTab === "reports" ? (
            reportsLoading ? (
              <div className="space-y-3">
                <PortalSkeleton type="card" />
                <PortalSkeleton type="card" />
              </div>
            ) : (
              <div className="space-y-5">
                {/* Overview bar */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                      Overall Attendance
                    </p>
                    <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                      {overview.overallAttendanceRate ?? 0}%
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {overview.totalPresent || 0} present · {overview.totalLeave || 0} leave ·{" "}
                      {overview.totalAbsent || 0} absent
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                      Completed Sessions
                    </p>
                    <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                      {overview.completedSessions ?? 0}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {overview.awaitingSubmission || 0} awaiting submission
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                      Verified Sessions
                    </p>
                    <p className="mt-1 text-2xl font-bold text-emerald-700 tabular-nums">
                      {overview.approved ?? 0}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {overview.rejected || 0} rejected
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                      Phase 6 Eligible
                    </p>
                    <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                      {overview.earningsEligible ?? 0}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      Admin-verified only
                    </p>
                  </div>
                </div>

                {/* Per-student report */}
                <div className="space-y-2.5">
                  <h2 className="text-sm font-semibold text-slate-900">
                    Student Attendance Summary ({perStudent.length})
                  </h2>
                  {perStudent.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-slate-200 p-4 text-xs text-slate-500">
                      No marked student attendance found for the selected filters.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                      {perStudent.map((stu) => (
                        <div
                          key={stu.studentId}
                          className="rounded-xl border border-slate-200/90 bg-white p-3.5 space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-slate-900">
                                {stu.fullName}
                              </p>
                              <p className="truncate text-[11px] text-slate-500">
                                {stu.email}
                              </p>
                            </div>
                            <span className="text-sm font-bold text-slate-900 tabular-nums shrink-0">
                              {stu.percentage}%
                            </span>
                          </div>
                          <PortalProgressBar progress={stu.percentage} showPercentage={false} />
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600 tabular-nums">
                            <span>{stu.total} total</span>
                            <span className="text-emerald-700 font-medium">{stu.present} present</span>
                            <span className="text-amber-700 font-medium">{stu.approvedLeave} leave</span>
                            <span className="text-rose-700 font-medium">{stu.absent} absent</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Per-teacher report */}
                <div className="space-y-2.5">
                  <h2 className="text-sm font-semibold text-slate-900">
                    Teacher Completion & Verification ({perTeacher.length})
                  </h2>
                  {perTeacher.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-slate-200 p-4 text-xs text-slate-500">
                      No completed sessions found for the selected filters.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                      {perTeacher.map((tch) => (
                        <div
                          key={tch.teacherId}
                          className="rounded-xl border border-slate-200/90 bg-white p-3.5 space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-slate-900">
                                {tch.fullName}
                              </p>
                              <p className="truncate text-[11px] text-slate-500">
                                {tch.email}
                              </p>
                            </div>
                            <PortalBadge variant="yellow" size="sm" dot={false}>
                              {tch.earningsEligible} eligible
                            </PortalBadge>
                          </div>
                          <PortalProgressBar progress={tch.completionRate} showPercentage={false} />
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600 tabular-nums">
                            <span>{tch.completedSessions} completed</span>
                            <span>{tch.awaitingSubmission} awaiting</span>
                            <span className="text-amber-700 font-medium">{tch.pendingReview} pending</span>
                            <span className="text-emerald-700 font-medium">{tch.approved} verified</span>
                            <span className="text-rose-700 font-medium">{tch.rejected} rejected</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )
          ) : activeTab === "awaiting" ? (
            pendingLoading ? (
              <PortalSkeleton type="card" />
            ) : awaitingSessions.length === 0 ? (
              <PortalEmptyState
                icon={ClipboardCheck}
                title="All completed sessions have attendance"
                description="No completed sessions are currently missing teacher attendance submissions."
              />
            ) : (
              <div className="space-y-3">
                {awaitingSessions.map((sess) => (
                  <article
                    key={sess._id}
                    className="rounded-xl border border-slate-200/90 border-l-[3px] border-l-amber-400 bg-white p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[15px] font-semibold text-slate-900 break-words">
                          {sess.title}
                        </h3>
                        <PortalBadge variant="pending" size="sm" dot={false}>
                          Awaiting submission
                        </PortalBadge>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-slate-400" />
                          {formatSessionDate(sess.startAt, sess.timezone)}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          {formatSessionTimeRange(sess.startAt, sess.endAt, sess.timezone)}
                        </span>
                        {sess.teacher?.fullName && (
                          <span className="inline-flex items-center gap-1.5">
                            <User className="h-3.5 w-3.5 text-slate-400" />
                            {sess.teacher.fullName}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5 text-slate-400" />
                          {(sess.students || []).length}{" "}
                          {(sess.students || []).length === 1 ? "student" : "students"}
                        </span>
                      </div>
                    </div>
                    <PortalButton
                      variant="secondary"
                      size="sm"
                      className="w-full min-h-[42px] sm:w-auto sm:min-h-[34px] shrink-0"
                      onClick={() => setModalTarget({ session: sess, attendance: null })}
                    >
                      Mark Attendance
                    </PortalButton>
                  </article>
                ))}
              </div>
            )
          ) : listLoading ? (
            <div className="space-y-3">
              <PortalSkeleton type="card" />
              <PortalSkeleton type="card" />
            </div>
          ) : attendances.length === 0 ? (
            <PortalEmptyState
              icon={ClipboardCheck}
              title="No attendance records found"
              description="Once teachers submit attendance for completed sessions, records appear here for verification."
            />
          ) : (
            <div className="space-y-3">
              {attendances.map((att) => {
                const sess = att.session || {};
                const meta = STATUS_BADGE[att.status] || {
                  label: att.status,
                  variant: "default",
                };
                const accent =
                  att.status === "approved"
                    ? "border-l-[3px] border-l-emerald-500"
                    : att.status === "rejected"
                      ? "border-l-[3px] border-l-rose-500"
                      : "border-l-[3px] border-l-amber-400";
                return (
                  <article
                    key={att._id}
                    className={`rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] ${accent}`}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-[15px] font-semibold text-slate-900 break-words">
                            {sess.title || "Class Session"}
                          </h3>
                          <PortalBadge variant={meta.variant} size="sm">
                            {meta.label}
                          </PortalBadge>
                          {att.earningsEligible && (
                            <PortalBadge variant="yellow" size="sm" dot={false}>
                              Earnings eligible
                            </PortalBadge>
                          )}
                        </div>
                        <div className="flex flex-col gap-1.5 text-xs text-slate-600 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
                          <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                            <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                            {formatSessionDate(sess.startAt || att.sessionStartAt, sess.timezone)}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <User className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                            {att.teacher?.fullName || "Teacher"}
                          </span>
                          {att.course?.title && (
                            <span className="inline-flex items-center gap-1.5 text-slate-500">
                              <GraduationCap className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                              {att.course.title}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tabular-nums">
                          <span className="text-emerald-700 font-medium">
                            {att.counts?.present || 0} present
                          </span>
                          <span className="text-amber-700 font-medium">
                            {att.counts?.approvedLeave || 0} leave
                          </span>
                          <span className="text-rose-700 font-medium">
                            {att.counts?.absent || 0} absent
                          </span>
                          <span className="text-slate-400">· v{att.version || 1}</span>
                        </div>
                        {att.reviewNote && (
                          <p className="rounded-lg border border-slate-200/80 bg-slate-50/70 px-3 py-1.5 text-xs text-slate-700 break-words">
                            <strong className="font-semibold">Review note:</strong>{" "}
                            {att.reviewNote}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <PortalButton
                          variant={att.status === "submitted" ? "secondary" : "outline"}
                          size="sm"
                          className="w-full min-h-[42px] rounded-xl sm:rounded-lg sm:w-auto sm:min-h-[34px]"
                          onClick={() => setModalTarget({ session: sess, attendance: att })}
                        >
                          {att.status === "submitted" ? "Review Attendance" : "View / Edit"}
                        </PortalButton>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {activeTab !== "reports" && (
        <PortalPagination
          page={pagination.page}
          totalPages={pagination.totalPages}
          totalItems={pagination.total}
          itemLabel="records"
          hasPreviousPage={pagination.hasPreviousPage}
          hasNextPage={pagination.hasNextPage}
          onPageChange={setPage}
        />
      )}

      <AttendanceQueryOpener onResolved={handleQueryResolved} />

      <AttendanceModal
        isOpen={Boolean(modalTarget)}
        onClose={() => setModalTarget(null)}
        session={modalTarget?.session}
        attendance={modalTarget?.attendance}
        role="admin"
        isSubmitting={submitMutation.isPending || reviewMutation.isPending}
        onSubmit={(payload) => submitMutation.mutate(payload)}
        onApprove={({ id, note }) =>
          reviewMutation.mutate({ id, decision: "approved", note })
        }
        onReject={({ id, note }) =>
          reviewMutation.mutate({ id, decision: "rejected", note })
        }
      />

      <MobileBottomSheet
        isOpen={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        title="Filter Attendance"
        subtitle={
          activeFilterCount > 0
            ? `${activeFilterCount} active filter${activeFilterCount === 1 ? "" : "s"}`
            : "Narrow down by teacher, student, course, or date"
        }
        footer={
          <div className="flex items-center gap-2">
            <PortalButton
              variant="outline"
              size="md"
              className="flex-1 min-h-[44px] rounded-xl"
              onClick={() => {
                resetFilters();
                setMobileFiltersOpen(false);
              }}
            >
              Reset
            </PortalButton>
            <PortalButton
              variant="secondary"
              size="md"
              className="flex-1 min-h-[44px] rounded-xl"
              onClick={() => setMobileFiltersOpen(false)}
            >
              Apply Filters
            </PortalButton>
          </div>
        }
      >
        <div className="space-y-3.5">
          <PortalSelect
            label="Teacher"
            value={teacherFilter}
            onChange={(e) => {
              setTeacherFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="all">All teachers</option>
            {safeOptions.teachers.map((t) => (
              <option key={t._id} value={t._id}>
                {t.fullName}
              </option>
            ))}
          </PortalSelect>

          {activeTab !== "awaiting" && (
            <PortalSelect
              label="Student"
              value={studentFilter}
              onChange={(e) => {
                setStudentFilter(e.target.value);
                setPage(1);
              }}
            >
              <option value="all">All students</option>
              {safeOptions.students.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.fullName}
                </option>
              ))}
            </PortalSelect>
          )}

          <PortalSelect
            label="Course"
            value={courseFilter}
            onChange={(e) => {
              setCourseFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="all">All courses</option>
            {safeOptions.courses.map((c) => (
              <option key={c._id} value={c._id}>
                {c.title}
              </option>
            ))}
          </PortalSelect>

          <div className="grid grid-cols-2 gap-2.5">
            <PortalInput
              label="From Date"
              type="date"
              value={dateFrom}
              onChange={(e) => {
                setDateFrom(e.target.value);
                setPage(1);
              }}
            />
            <PortalInput
              label="To Date"
              type="date"
              value={dateTo}
              onChange={(e) => {
                setDateTo(e.target.value);
                setPage(1);
              }}
            />
          </div>
        </div>
      </MobileBottomSheet>
    </div>
  );
}
