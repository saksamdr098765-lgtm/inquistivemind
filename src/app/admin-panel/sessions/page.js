"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Filter,
  Layers,
  Plus,
  Repeat,
  RotateCcw,
  Search,
  Settings2,
  XCircle,
} from "lucide-react";
import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalStatCard from "@/app/Components/portal-ui/PortalStatCard";
import PortalTabs from "@/app/Components/portal-ui/PortalTabs";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";
import PortalPagination from "@/app/Components/portal-ui/PortalPagination";
import MobileBottomSheet from "@/app/Components/portal-ui/MobileBottomSheet";
import MobileSegmentedControl from "@/app/Components/portal-ui/MobileSegmentedControl";
import DeleteConfirmModal from "@/app/Components/portal-ui/DeleteConfirmModal";
import SessionCardList from "@/app/Components/sessions/SessionCardList";
import SessionDetailsModal from "@/app/Components/sessions/SessionDetailsModal";
import SessionFormModal from "@/app/Components/sessions/SessionFormModal";
import {
  CancelSessionModal,
  RescheduleSessionModal,
} from "@/app/Components/sessions/RescheduleCancelModals";
import RecurringScheduleFormModal from "@/app/Components/sessions/RecurringScheduleFormModal";
import RecurringSchedulesList from "@/app/Components/sessions/RecurringSchedulesList";
import RecurringScopeModal from "@/app/Components/sessions/RecurringScopeModal";
import ZoomJobsModal from "@/app/Components/sessions/ZoomJobsModal";
import {
  useAdminCancelSession,
  useAdminCompleteSession,
  useAdminCreateSession,
  useAdminDeleteSession,
  useAdminRescheduleSession,
  useAdminSessionFormOptions,
  useAdminSessions,
  useAdminUpdateSession,
} from "@/Hooks/useClassSessions";
import {
  useCancelRecurringSchedule,
  useCreateRecurringSchedule,
  useGenerateRecurringWindow,
  usePauseRecurringSchedule,
  useRecurringSchedules,
  useResumeRecurringSchedule,
  useRetryZoomSync,
  useSessionJoinAccess,
  useUpdateRecurringSchedule,
  useZoomHostAccess,
} from "@/Hooks/useRecurringSchedules";
import useDebounce from "@/Hooks/useDebounce";

export default function AdminSessionsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("upcoming");
  const [searchInput, setSearchInput] = useState("");
  const [teacherFilter, setTeacherFilter] = useState("all");
  const [studentFilter, setStudentFilter] = useState("all");
  const [courseFilter, setCourseFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [zoomStatusFilter, setZoomStatusFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [editingSession, setEditingSession] = useState(null);
  const [detailSession, setDetailSession] = useState(null);
  const [rescheduleTarget, setRescheduleTarget] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [cancelScope, setCancelScope] = useState("single");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [recurringFormOpen, setRecurringFormOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [recurringAnchorId, setRecurringAnchorId] = useState(null);
  const [recurringScope, setRecurringScope] = useState("future");
  const [cancelScheduleTarget, setCancelScheduleTarget] = useState(null);
  const [scopePrompt, setScopePrompt] = useState(null); // { mode: "edit"|"cancel", session }
  const [jobsModalOpen, setJobsModalOpen] = useState(false);

  const debouncedSearch = useDebounce(searchInput, 300);

  const queryParams = useMemo(() => {
    const params = { page, limit: 15 };
    if (activeTab === "upcoming") {
      params.timeframe = "upcoming";
      params.status = "scheduled";
    } else if (activeTab === "completed") {
      params.status = "completed";
      params.sort = "latest";
    } else if (activeTab === "cancelled") {
      params.status = "cancelled";
      params.sort = "latest";
    } else {
      params.timeframe = "all";
      if (statusFilter !== "all") params.status = statusFilter;
      params.sort = "latest";
    }

    if (debouncedSearch.trim()) params.search = debouncedSearch.trim();
    if (teacherFilter !== "all") params.teacher = teacherFilter;
    if (studentFilter !== "all") params.student = studentFilter;
    if (courseFilter !== "all") params.course = courseFilter;
    if (zoomStatusFilter !== "all") params.zoomStatus = zoomStatusFilter;
    if (dateFrom) params.dateFrom = dateFrom;
    if (dateTo) params.dateTo = dateTo;
    return params;
  }, [activeTab, page, debouncedSearch, teacherFilter, studentFilter, courseFilter, statusFilter, zoomStatusFilter, dateFrom, dateTo]);

  const { data, isLoading, isFetching } = useAdminSessions(queryParams);
  const { data: options } = useAdminSessionFormOptions(true);
  const { data: recurringData, isLoading: recurringLoading } = useRecurringSchedules({}, {
    enabled: true,
  });

  const createMutation = useAdminCreateSession(() => {
    setFormOpen(false);
    setEditingSession(null);
  });
  const updateMutation = useAdminUpdateSession(() => {
    setFormOpen(false);
    setEditingSession(null);
  });
  const rescheduleMutation = useAdminRescheduleSession(() => setRescheduleTarget(null));
  const cancelMutation = useAdminCancelSession(() => {
    setCancelTarget(null);
    setCancelScope("single");
  });
  const completeMutation = useAdminCompleteSession();
  const deleteMutation = useAdminDeleteSession(() => setDeleteTarget(null));

  const createRecurringMutation = useCreateRecurringSchedule(() => {
    setRecurringFormOpen(false);
    setEditingSchedule(null);
    setRecurringAnchorId(null);
  });
  const updateRecurringMutation = useUpdateRecurringSchedule(() => {
    setRecurringFormOpen(false);
    setEditingSchedule(null);
    setRecurringAnchorId(null);
  });
  const pauseRecurringMutation = usePauseRecurringSchedule();
  const resumeRecurringMutation = useResumeRecurringSchedule();
  const cancelRecurringMutation = useCancelRecurringSchedule(() => setCancelScheduleTarget(null));
  const generateRecurringMutation = useGenerateRecurringWindow();
  const retryZoomMutation = useRetryZoomSync();
  const hostAccessMutation = useZoomHostAccess();
  const joinAccessMutation = useSessionJoinAccess();

  const sessions = data?.sessions || [];
  const recurringSchedules = recurringData?.schedules || [];
  const summary = data?.summary || {
    upcoming: 0,
    completed: 0,
    cancelled: 0,
    total: 0,
    zoomFailed: 0,
    zoomMissing: 0,
  };
  const pagination = data?.pagination || { page: 1, totalPages: 1, total: 0 };

  const safeOptions = options || { teachers: [], students: [], courses: [], batches: [] };

  const tabs = [
    { id: "upcoming", label: "Upcoming", icon: CalendarClock, count: summary.upcoming },
    { id: "completed", label: "Completed", icon: CheckCircle2, count: summary.completed },
    { id: "cancelled", label: "Cancelled", icon: XCircle, count: summary.cancelled },
    { id: "all", label: "All Sessions", icon: Layers, count: summary.total },
    { id: "recurring", label: "Recurring", icon: Repeat, count: recurringSchedules.length },
  ];

  const resetFilters = () => {
    setSearchInput("");
    setTeacherFilter("all");
    setStudentFilter("all");
    setCourseFilter("all");
    setStatusFilter("all");
    setZoomStatusFilter("all");
    setDateFrom("");
    setDateTo("");
    setPage(1);
  };

  const activeFilterCount = [
    Boolean(searchInput.trim()),
    teacherFilter !== "all",
    studentFilter !== "all",
    courseFilter !== "all",
    statusFilter !== "all",
    zoomStatusFilter !== "all",
    Boolean(dateFrom),
    Boolean(dateTo),
  ].filter(Boolean).length;

  const hasActiveFilters = activeFilterCount > 0;

  const handleOpenCreate = () => {
    setEditingSession(null);
    setFormOpen(true);
  };

  const handleOpenCreateRecurring = () => {
    setEditingSchedule(null);
    setRecurringAnchorId(null);
    setRecurringScope("future");
    setRecurringFormOpen(true);
  };

  const handleSessionEditClick = (session) => {
    if (session.recurringSchedule) {
      setScopePrompt({ mode: "edit", session });
    } else {
      setEditingSession(session);
      setFormOpen(true);
    }
  };

  const handleSessionCancelClick = (session) => {
    if (session.recurringSchedule) {
      setScopePrompt({ mode: "cancel", session });
    } else {
      setCancelScope("single");
      setCancelTarget(session);
    }
  };

  const handleFormSubmit = (payload) => {
    if (editingSession?._id) {
      updateMutation.mutate({ id: editingSession._id, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  const handleRecurringSubmit = (payload) => {
    if (editingSchedule?._id) {
      updateRecurringMutation.mutate({
        id: editingSchedule._id,
        data: {
          ...payload,
          ...(recurringAnchorId && payload.scope === "future"
            ? { fromSessionId: recurringAnchorId }
            : {}),
        },
      });
    } else {
      createRecurringMutation.mutate(payload);
    }
  };

  return (
    <div className="space-y-3.5 sm:space-y-5 pb-10 min-w-0">
      {/* Compact Mobile Header (< 640px) */}
      <div className="sm:hidden space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 leading-tight">
              Classes &amp; Sessions
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
              {summary.upcoming} upcoming · {summary.completed} completed · {summary.cancelled} cancelled
            </p>
          </div>
          <PortalButton
            variant="secondary"
            size="sm"
            icon={Plus}
            onClick={handleOpenCreate}
            className="shrink-0 min-h-[38px] rounded-xl px-3"
          >
            New
          </PortalButton>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={handleOpenCreateRecurring}
            className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full bg-slate-100 px-3 text-xs font-medium text-slate-700 active:bg-slate-200 whitespace-nowrap"
          >
            <Repeat className="h-3.5 w-3.5 text-slate-500" />
            Recurring
          </button>
          <button
            type="button"
            onClick={() => setJobsModalOpen(true)}
            className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full bg-slate-100 px-3 text-xs font-medium text-slate-700 active:bg-slate-200 whitespace-nowrap"
          >
            <Settings2 className="h-3.5 w-3.5 text-slate-500" />
            Zoom Jobs
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab(activeTab === "all" ? "upcoming" : "all");
              setPage(1);
            }}
            className={`inline-flex min-h-[34px] shrink-0 items-center rounded-full px-3 text-xs font-medium whitespace-nowrap ${
              activeTab === "all"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 active:bg-slate-200"
            }`}
          >
            All ({summary.total})
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab(activeTab === "recurring" ? "upcoming" : "recurring");
              setPage(1);
            }}
            className={`inline-flex min-h-[34px] shrink-0 items-center rounded-full px-3 text-xs font-medium whitespace-nowrap ${
              activeTab === "recurring"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 active:bg-slate-200"
            }`}
          >
            Series
          </button>
        </div>

        <MobileSegmentedControl
          layoutId="admin-sessions-seg"
          value={["upcoming", "completed", "cancelled"].includes(activeTab) ? activeTab : ""}
          onChange={(tab) => {
            setActiveTab(tab);
            setPage(1);
          }}
          options={[
            { id: "upcoming", label: "Upcoming", count: summary.upcoming },
            { id: "completed", label: "Completed", count: summary.completed },
            { id: "cancelled", label: "Cancelled", count: summary.cancelled },
          ]}
        />

        {activeTab !== "recurring" && (
          <div className="flex items-center gap-2">
            <div className="min-w-0 flex-1">
              <PortalInput
                icon={Search}
                aria-label="Search sessions"
                placeholder="Search sessions..."
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  setPage(1);
                }}
              />
            </div>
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
        )}
      </div>

      {/* Approved Desktop Header & Stats (>= 640px) — preserved verbatim */}
      <div className="hidden sm:block space-y-5">
      <PortalPageHeader
        title="Classes & Sessions"
        description="Schedule one-time or recurring sessions with timezone accuracy, conflict prevention, and Zoom sync."
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Classes & Sessions" },
        ]}
        actions={
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
            <PortalButton
              variant="secondary"
              size="sm"
              icon={Plus}
              onClick={handleOpenCreate}
              className="col-span-2 min-h-[42px] sm:col-span-1 sm:min-h-[36px] sm:order-3"
            >
              Create session
            </PortalButton>
            <PortalButton
              variant="outline"
              size="sm"
              icon={Repeat}
              onClick={handleOpenCreateRecurring}
              className="min-h-[40px] sm:min-h-[36px] sm:order-2"
            >
              Recurring
            </PortalButton>
            <PortalButton
              variant="outline"
              size="sm"
              icon={Settings2}
              onClick={() => setJobsModalOpen(true)}
              className="min-h-[40px] sm:min-h-[36px] sm:order-1"
            >
              Zoom Jobs
            </PortalButton>
          </div>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <PortalStatCard
          title="Upcoming"
          value={summary.upcoming}
          colorScheme="blue"
          icon={<CalendarClock className="h-4 w-4" />}
        />
        <PortalStatCard
          title="Completed"
          value={summary.completed}
          colorScheme="emerald"
          icon={<CheckCircle2 className="h-4 w-4" />}
        />
        <PortalStatCard
          title="Cancelled"
          value={summary.cancelled}
          colorScheme="rose"
          icon={<XCircle className="h-4 w-4" />}
        />
        <PortalStatCard
          title="Total Sessions"
          value={summary.total}
          colorScheme="yellow"
          icon={<Layers className="h-4 w-4" />}
        />
      </div>
      </div>

      {(summary.zoomFailed > 0 || summary.zoomMissing > 0) && (
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 border-l-[3px] border-l-rose-500 bg-white px-4 py-3 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5 min-w-0">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
            <div className="min-w-0 text-xs">
              <p className="font-semibold text-slate-900">
                Zoom sync needs attention
              </p>
              <p className="mt-0.5 text-slate-600 leading-relaxed">
                {summary.zoomFailed > 0 && (
                  <span>
                    <strong className="font-semibold text-rose-700 tabular-nums">
                      {summary.zoomFailed}
                    </strong>{" "}
                    failing or retrying
                  </span>
                )}
                {summary.zoomFailed > 0 && summary.zoomMissing > 0 && (
                  <span className="text-slate-300"> · </span>
                )}
                {summary.zoomMissing > 0 && (
                  <span>
                    <strong className="font-semibold text-amber-800 tabular-nums">
                      {summary.zoomMissing}
                    </strong>{" "}
                    without a Zoom meeting
                  </span>
                )}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center shrink-0">
            {summary.zoomFailed > 0 && (
              <PortalButton
                variant="outline"
                size="sm"
                className="min-h-[38px] sm:min-h-[32px] border-rose-200 text-rose-700 hover:bg-rose-50"
                onClick={() => {
                  setActiveTab("all");
                  setStatusFilter("all");
                  setZoomStatusFilter("issues");
                  setShowFilters(true);
                  setPage(1);
                }}
              >
                View failing ({summary.zoomFailed})
              </PortalButton>
            )}
            {summary.zoomMissing > 0 && (
              <PortalButton
                variant="outline"
                size="sm"
                className="min-h-[38px] sm:min-h-[32px]"
                onClick={() => {
                  setActiveTab("all");
                  setStatusFilter("scheduled");
                  setZoomStatusFilter("missing");
                  setShowFilters(true);
                  setPage(1);
                }}
              >
                Missing ({summary.zoomMissing})
              </PortalButton>
            )}
            <PortalButton
              variant="ghost"
              size="sm"
              className="col-span-2 min-h-[36px] sm:col-span-1 sm:min-h-[32px]"
              onClick={() => setJobsModalOpen(true)}
            >
              Open Zoom Jobs
            </PortalButton>
          </div>
        </div>
      )}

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

        {activeTab !== "recurring" && (
          <div className="hidden sm:block space-y-3 border-b border-slate-200/80 bg-slate-50/40 p-3 sm:p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="flex-1 min-w-0">
              <PortalInput
                icon={Search}
                aria-label="Search sessions"
                placeholder="Search sessions..."
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  setPage(1);
                }}
              />
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <PortalButton
                variant={showFilters ? "secondary" : "outline"}
                size="sm"
                icon={Filter}
                className="flex-1 min-h-[40px] sm:flex-none sm:min-h-[36px]"
                onClick={() => setShowFilters((prev) => !prev)}
              >
                {activeFilterCount > 0 ? `Filters (${activeFilterCount})` : "Filters"}
              </PortalButton>
              {hasActiveFilters && (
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

              <PortalSelect
                label="Zoom Status"
                value={zoomStatusFilter}
                onChange={(e) => {
                  setZoomStatusFilter(e.target.value);
                  setPage(1);
                }}
              >
                <option value="all">All Zoom states</option>
                <option value="issues">Failed or retrying</option>
                <option value="failed">Failed only</option>
                <option value="retrying">Retrying</option>
                <option value="missing">No Zoom meeting</option>
                <option value="synced">Zoom synced</option>
              </PortalSelect>

              {activeTab === "all" && (
                <PortalSelect
                  label="Status"
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="all">All statuses</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </PortalSelect>
              )}
            </div>
          )}
        </div>
        )}

        <div className={`sm:p-4 space-y-4 ${activeTab !== "recurring" && isFetching && !isLoading ? "opacity-75 transition-opacity" : ""}`}>
          {activeTab === "recurring" ? (
            recurringLoading ? (
              <div className="space-y-3">
                <PortalSkeleton type="card" />
                <PortalSkeleton type="card" />
              </div>
            ) : recurringSchedules.length === 0 ? (
              <PortalEmptyState
                icon={Repeat}
                title="No recurring schedules yet"
                description="Create a recurring schedule to automatically generate upcoming sessions and Zoom meetings."
                actionText="Create Recurring"
                onAction={handleOpenCreateRecurring}
              />
            ) : (
              <RecurringSchedulesList
                schedules={recurringSchedules}
                onEdit={(sched) => {
                  setEditingSchedule(sched);
                  setRecurringAnchorId(null);
                  setRecurringScope("future");
                  setRecurringFormOpen(true);
                }}
                onPause={(id) => pauseRecurringMutation.mutate(id)}
                onResume={(id) => resumeRecurringMutation.mutate(id)}
                onGenerate={(id) => generateRecurringMutation.mutate(id)}
                onCancel={setCancelScheduleTarget}
              />
            )
          ) : isLoading ? (
            <div className="space-y-3">
              <PortalSkeleton type="card" />
              <PortalSkeleton type="card" />
            </div>
          ) : sessions.length === 0 ? (
            <PortalEmptyState
              icon={CalendarClock}
              title="No sessions found"
              description={
                hasActiveFilters
                  ? "Try clearing your filters or searching with a different keyword."
                  : "Create your first class session to assign teachers, students, and schedules."
              }
              actionText={hasActiveFilters ? "Reset filters" : "Create session"}
              onAction={hasActiveFilters ? resetFilters : handleOpenCreate}
            />
          ) : (
            <SessionCardList
              sessions={sessions}
              role="admin"
              onView={setDetailSession}
              onEdit={handleSessionEditClick}
              onReschedule={setRescheduleTarget}
              onComplete={(s) => completeMutation.mutate(s._id)}
              onCancel={handleSessionCancelClick}
              onDelete={setDeleteTarget}
              onStartHost={(s) => hostAccessMutation.mutate(s._id)}
              onJoinClass={(s) => joinAccessMutation.mutate(s._id)}
              onRetryZoom={(s) => retryZoomMutation.mutate(s._id)}
              onOpenAttendance={(s) =>
                router.push(`/admin-panel/attendance?sessionId=${s._id}`)
              }
            />
          )}
        </div>
      </div>

      {activeTab !== "recurring" && (
        <PortalPagination
          page={pagination.page}
          totalPages={pagination.totalPages}
          totalItems={pagination.total}
          itemLabel="sessions"
          hasPreviousPage={pagination.hasPreviousPage}
          hasNextPage={pagination.hasNextPage}
          onPageChange={setPage}
        />
      )}

      <SessionFormModal
        isOpen={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingSession(null);
        }}
        initialSession={editingSession}
        options={safeOptions}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
        onSubmit={handleFormSubmit}
      />

      <RecurringScheduleFormModal
        isOpen={recurringFormOpen}
        onClose={() => {
          setRecurringFormOpen(false);
          setEditingSchedule(null);
          setRecurringAnchorId(null);
        }}
        initialSchedule={editingSchedule}
        initialScope={recurringScope}
        options={safeOptions}
        isSubmitting={createRecurringMutation.isPending || updateRecurringMutation.isPending}
        onSubmit={handleRecurringSubmit}
      />

      <RecurringScopeModal
        isOpen={Boolean(scopePrompt)}
        onClose={() => setScopePrompt(null)}
        mode={scopePrompt?.mode || "edit"}
        sessionTitle={scopePrompt?.session?.title || ""}
        onChooseSingle={() => {
          const target = scopePrompt?.session;
          const mode = scopePrompt?.mode;
          setScopePrompt(null);
          if (!target) return;
          if (mode === "edit") {
            setEditingSession(target);
            setFormOpen(true);
          } else {
            setCancelScope("single");
            setCancelTarget(target);
          }
        }}
        onChooseFuture={() => {
          const target = scopePrompt?.session;
          const mode = scopePrompt?.mode;
          setScopePrompt(null);
          if (!target) return;
          if (mode === "edit") {
            const sched = recurringSchedules.find(
              (rs) => String(rs._id) === String(target.recurringSchedule)
            );
            if (sched) {
              setEditingSchedule(sched);
              setRecurringAnchorId(target._id);
              setRecurringScope("future");
              setRecurringFormOpen(true);
            } else {
              setEditingSession(target);
              setFormOpen(true);
            }
          } else {
            setCancelScope("future");
            setCancelTarget(target);
          }
        }}
      />

      <ZoomJobsModal isOpen={jobsModalOpen} onClose={() => setJobsModalOpen(false)} />

      <SessionDetailsModal
        isOpen={Boolean(detailSession)}
        onClose={() => setDetailSession(null)}
        session={detailSession}
        role="admin"
        onStartHost={(s) => hostAccessMutation.mutate(s._id)}
        onJoinClass={(s) => joinAccessMutation.mutate(s._id)}
        onRetryZoom={(s) => retryZoomMutation.mutate(s._id)}
        onOpenAttendance={(s) => {
          setDetailSession(null);
          router.push(`/admin-panel/attendance?sessionId=${s._id}`);
        }}
      />

      <RescheduleSessionModal
        isOpen={Boolean(rescheduleTarget)}
        onClose={() => setRescheduleTarget(null)}
        session={rescheduleTarget}
        isSubmitting={rescheduleMutation.isPending}
        onConfirm={(payload) =>
          rescheduleMutation.mutate({ id: rescheduleTarget._id, data: payload })
        }
      />

      <CancelSessionModal
        isOpen={Boolean(cancelTarget)}
        onClose={() => {
          setCancelTarget(null);
          setCancelScope("single");
        }}
        session={cancelTarget}
        scope={cancelScope}
        isSubmitting={cancelMutation.isPending}
        onConfirm={(reason) =>
          cancelMutation.mutate({ id: cancelTarget._id, reason, scope: cancelScope })
        }
      />

      <DeleteConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteMutation.mutate(deleteTarget._id)}
        isDeleting={deleteMutation.isPending}
        title="Delete Session?"
        message={`"${deleteTarget?.title || "This session"}" will be removed from active schedules (soft-deleted and kept safely in the database).`}
        confirmText="Delete Session"
      />

      <DeleteConfirmModal
        isOpen={Boolean(cancelScheduleTarget)}
        onClose={() => setCancelScheduleTarget(null)}
        onConfirm={() =>
          cancelRecurringMutation.mutate({
            id: cancelScheduleTarget._id,
            reason: "Recurring schedule cancelled by admin.",
          })
        }
        isDeleting={cancelRecurringMutation.isPending}
        title="Cancel Recurring Schedule?"
        message={`"${cancelScheduleTarget?.title || "This schedule"}" and all upcoming scheduled sessions in it will be cancelled. Completed history will be preserved.`}
        confirmText="Cancel Schedule"
      />

      <MobileBottomSheet
        isOpen={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        title="Filter Sessions"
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

          <PortalSelect
            label="Zoom Status"
            value={zoomStatusFilter}
            onChange={(e) => {
              setZoomStatusFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="all">All Zoom states</option>
            <option value="issues">Failed or retrying</option>
            <option value="failed">Failed only</option>
            <option value="retrying">Retrying</option>
            <option value="missing">No Zoom meeting</option>
            <option value="synced">Zoom synced</option>
          </PortalSelect>

          {activeTab === "all" && (
            <PortalSelect
              label="Status"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
            >
              <option value="all">All statuses</option>
              <option value="scheduled">Scheduled</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </PortalSelect>
          )}
        </div>
      </MobileBottomSheet>
    </div>
  );
}
