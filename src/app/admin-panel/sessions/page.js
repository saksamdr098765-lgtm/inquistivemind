"use client";

import { useMemo, useState } from "react";
import {
  CalendarClock,
  CheckCircle2,
  Filter,
  Layers,
  Plus,
  RotateCcw,
  Search,
  XCircle,
} from "lucide-react";
import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalStatCard from "@/app/Components/portal-ui/PortalStatCard";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalTabs from "@/app/Components/portal-ui/PortalTabs";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";
import PortalPagination from "@/app/Components/portal-ui/PortalPagination";
import DeleteConfirmModal from "@/app/Components/portal-ui/DeleteConfirmModal";
import SessionCardList from "@/app/Components/sessions/SessionCardList";
import SessionDetailsModal from "@/app/Components/sessions/SessionDetailsModal";
import SessionFormModal from "@/app/Components/sessions/SessionFormModal";
import {
  CancelSessionModal,
  RescheduleSessionModal,
} from "@/app/Components/sessions/RescheduleCancelModals";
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
import useDebounce from "@/Hooks/useDebounce";

export default function AdminSessionsPage() {
  const [activeTab, setActiveTab] = useState("upcoming");
  const [searchInput, setSearchInput] = useState("");
  const [teacherFilter, setTeacherFilter] = useState("all");
  const [studentFilter, setStudentFilter] = useState("all");
  const [courseFilter, setCourseFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [editingSession, setEditingSession] = useState(null);
  const [detailSession, setDetailSession] = useState(null);
  const [rescheduleTarget, setRescheduleTarget] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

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
    if (dateFrom) params.dateFrom = dateFrom;
    if (dateTo) params.dateTo = dateTo;
    return params;
  }, [activeTab, page, debouncedSearch, teacherFilter, studentFilter, courseFilter, statusFilter, dateFrom, dateTo]);

  const { data, isLoading, isFetching } = useAdminSessions(queryParams);
  const { data: options } = useAdminSessionFormOptions(true);

  const createMutation = useAdminCreateSession(() => {
    setFormOpen(false);
    setEditingSession(null);
  });
  const updateMutation = useAdminUpdateSession(() => {
    setFormOpen(false);
    setEditingSession(null);
  });
  const rescheduleMutation = useAdminRescheduleSession(() => setRescheduleTarget(null));
  const cancelMutation = useAdminCancelSession(() => setCancelTarget(null));
  const completeMutation = useAdminCompleteSession();
  const deleteMutation = useAdminDeleteSession(() => setDeleteTarget(null));

  const sessions = data?.sessions || [];
  const summary = data?.summary || { upcoming: 0, completed: 0, cancelled: 0, total: 0 };
  const pagination = data?.pagination || { page: 1, totalPages: 1, total: 0 };

  const safeOptions = options || { teachers: [], students: [], courses: [], batches: [] };

  const tabs = [
    { id: "upcoming", label: "Upcoming", icon: CalendarClock, count: summary.upcoming },
    { id: "completed", label: "Completed", icon: CheckCircle2, count: summary.completed },
    { id: "cancelled", label: "Cancelled", icon: XCircle, count: summary.cancelled },
    { id: "all", label: "All Sessions", icon: Layers, count: summary.total },
  ];

  const resetFilters = () => {
    setSearchInput("");
    setTeacherFilter("all");
    setStudentFilter("all");
    setCourseFilter("all");
    setStatusFilter("all");
    setDateFrom("");
    setDateTo("");
    setPage(1);
  };

  const hasActiveFilters =
    Boolean(searchInput.trim()) ||
    teacherFilter !== "all" ||
    studentFilter !== "all" ||
    courseFilter !== "all" ||
    statusFilter !== "all" ||
    Boolean(dateFrom) ||
    Boolean(dateTo);

  const handleOpenCreate = () => {
    setEditingSession(null);
    setFormOpen(true);
  };

  const handleFormSubmit = (payload) => {
    if (editingSession?._id) {
      updateMutation.mutate({ id: editingSession._id, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <div className="space-y-5 pb-10 min-w-0">
      <PortalPageHeader
        title="Classes & Sessions"
        description="Schedule, edit, reschedule, cancel, and track academy sessions with timezone accuracy and conflict prevention."
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Classes & Sessions" },
        ]}
        actions={
          <PortalButton variant="primary" size="sm" icon={Plus} onClick={handleOpenCreate}>
            Create session
          </PortalButton>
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

      <PortalCard className="p-0 overflow-hidden">
        <div className="px-4 pt-2">
          <PortalTabs
            tabs={tabs}
            activeTab={activeTab}
            onChange={(tab) => {
              setActiveTab(tab);
              setPage(1);
            }}
          />
        </div>

        <div className="space-y-3 border-b border-slate-200/80 bg-slate-50/40 p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="flex-1 min-w-0">
              <PortalInput
                icon={Search}
                aria-label="Search sessions"
                placeholder="Search session title or description..."
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  setPage(1);
                }}
              />
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <PortalButton
                variant={showFilters ? "primary" : "secondary"}
                size="sm"
                icon={Filter}
                onClick={() => setShowFilters((prev) => !prev)}
              >
                Filters
              </PortalButton>
              {hasActiveFilters && (
                <PortalButton variant="ghost" size="sm" icon={RotateCcw} onClick={resetFilters}>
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

        <div className={`p-4 space-y-4 ${isFetching && !isLoading ? "opacity-75 transition-opacity" : ""}`}>
          {isLoading ? (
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
              onEdit={(s) => {
                setEditingSession(s);
                setFormOpen(true);
              }}
              onReschedule={setRescheduleTarget}
              onComplete={(s) => completeMutation.mutate(s._id)}
              onCancel={setCancelTarget}
              onDelete={setDeleteTarget}
            />
          )}
        </div>
      </PortalCard>

      <PortalPagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        totalItems={pagination.total}
        itemLabel="sessions"
        hasPreviousPage={pagination.hasPreviousPage}
        hasNextPage={pagination.hasNextPage}
        onPageChange={setPage}
      />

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

      <SessionDetailsModal
        isOpen={Boolean(detailSession)}
        onClose={() => setDetailSession(null)}
        session={detailSession}
        role="admin"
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
        onClose={() => setCancelTarget(null)}
        session={cancelTarget}
        isSubmitting={cancelMutation.isPending}
        onConfirm={(reason) => cancelMutation.mutate({ id: cancelTarget._id, reason })}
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
    </div>
  );
}
