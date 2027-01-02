"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarClock, CheckCircle2, History, Layers, Search, XCircle } from "lucide-react";
import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalStatCard from "@/app/Components/portal-ui/PortalStatCard";
import PortalTabs from "@/app/Components/portal-ui/PortalTabs";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";
import PortalPagination from "@/app/Components/portal-ui/PortalPagination";
import MobileSegmentedControl from "@/app/Components/portal-ui/MobileSegmentedControl";
import SessionCardList from "@/app/Components/sessions/SessionCardList";
import SessionDetailsModal from "@/app/Components/sessions/SessionDetailsModal";
import { useAdminCompleteSession, useTeacherSessions } from "@/Hooks/useClassSessions";
import { useSessionJoinAccess, useZoomHostAccess } from "@/Hooks/useRecurringSchedules";
import useDebounce from "@/Hooks/useDebounce";

export default function TeacherSessions() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("upcoming");
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);
  const [detailSession, setDetailSession] = useState(null);

  const debouncedSearch = useDebounce(searchInput, 300);

  const params = useMemo(() => {
    const p = { page, limit: 15 };
    if (activeTab === "upcoming") {
      p.timeframe = "upcoming";
      p.status = "scheduled";
    } else if (activeTab === "previous") {
      p.timeframe = "previous";
      p.sort = "latest";
    } else if (activeTab === "cancelled") {
      p.status = "cancelled";
      p.sort = "latest";
    } else {
      p.timeframe = "all";
      p.sort = "latest";
    }
    if (debouncedSearch.trim()) p.search = debouncedSearch.trim();
    return p;
  }, [activeTab, page, debouncedSearch]);

  const { data, isLoading, isFetching } = useTeacherSessions(params);
  const hostAccessMutation = useZoomHostAccess();
  const joinAccessMutation = useSessionJoinAccess();
  const completeMutation = useAdminCompleteSession();
  const sessions = data?.sessions || [];
  const summary = data?.summary || { upcoming: 0, completed: 0, cancelled: 0, total: 0 };
  const pagination = data?.pagination || { page: 1, totalPages: 1, total: 0 };

  const tabs = [
    { id: "upcoming", label: "Upcoming", icon: CalendarClock, count: summary.upcoming },
    { id: "previous", label: "Previous", icon: History },
    { id: "cancelled", label: "Cancelled", icon: XCircle, count: summary.cancelled },
    { id: "all", label: "All", icon: Layers, count: summary.total },
  ];

  return (
    <div className="space-y-3.5 sm:space-y-5 pb-10 min-w-0">
      {/* Compact Mobile Header (< 640px) */}
      <div className="sm:hidden space-y-3">
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 leading-tight">
              My Sessions
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
              {summary.upcoming} upcoming · {summary.completed} completed · {summary.cancelled} cancelled
            </p>
          </div>
        </div>

        <MobileSegmentedControl
          layoutId="teacher-sessions-seg"
          value={activeTab === "all" ? "" : activeTab}
          onChange={(tab) => {
            setActiveTab(tab);
            setPage(1);
          }}
          options={[
            { id: "upcoming", label: "Upcoming", count: summary.upcoming },
            { id: "previous", label: "Previous" },
            { id: "cancelled", label: "Cancelled", count: summary.cancelled },
          ]}
        />

        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <PortalInput
              icon={Search}
              aria-label="Search assigned sessions"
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
            onClick={() => {
              setActiveTab(activeTab === "all" ? "upcoming" : "all");
              setPage(1);
            }}
            className={`shrink-0 rounded-lg px-3 min-h-[40px] text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === "all"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 active:bg-slate-200"
            }`}
          >
            All ({summary.total})
          </button>
        </div>
      </div>

      {/* Approved Desktop Header & Stats (>= 640px) — preserved verbatim */}
      <div className="hidden sm:block space-y-5">
      <PortalPageHeader
        title="My Sessions"
        description="View your upcoming and previous assigned classes, schedules, and student lists."
        breadcrumbs={[
          { label: "Dashboard", href: "/teacher-profile/dashboard" },
          { label: "Sessions" },
        ]}
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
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
        <div className="col-span-2 sm:col-span-1">
          <PortalStatCard
            title="Cancelled"
            value={summary.cancelled}
            colorScheme="rose"
            icon={<XCircle className="h-4 w-4" />}
          />
        </div>
      </div>
      </div>

      {/* Desktop PortalCard wrapper kept verbatim; flat borderless flow on mobile */}
      <div className="sm:rounded-xl sm:border sm:border-slate-200/90 sm:bg-white sm:shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:overflow-hidden">
        <div className="hidden sm:block px-4 pt-2">
          <PortalTabs
            tabs={tabs}
            activeTab={activeTab}
            onChange={(tab) => {
              setActiveTab(tab);
              setPage(1);
            }}
          />
        </div>

        <div className="hidden sm:block border-b border-slate-200/80 bg-slate-50/40 p-4">
          <PortalInput
            icon={Search}
            aria-label="Search assigned sessions"
            placeholder="Search assigned sessions..."
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className={`sm:p-4 ${isFetching && !isLoading ? "opacity-75 transition-opacity" : ""}`}>
          {isLoading ? (
            <div className="space-y-3">
              <PortalSkeleton type="card" />
              <PortalSkeleton type="card" />
            </div>
          ) : sessions.length === 0 ? (
            <PortalEmptyState
              icon={CalendarClock}
              title="No sessions here yet"
              description="Sessions assigned to you by the academy coordinator will appear here with times and student rosters."
            />
          ) : (
            <SessionCardList
              sessions={sessions}
              role="teacher"
              onView={setDetailSession}
              onStartHost={(s) => hostAccessMutation.mutate(s._id)}
              onJoinClass={(s) => joinAccessMutation.mutate(s._id)}
              onComplete={(s) => completeMutation.mutate(s._id)}
              onOpenAttendance={(s) =>
                router.push(`/teacher-profile/attendance?sessionId=${s._id}`)
              }
            />
          )}
        </div>
      </div>

      <PortalPagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        totalItems={pagination.total}
        itemLabel="sessions"
        hasPreviousPage={pagination.hasPreviousPage}
        hasNextPage={pagination.hasNextPage}
        onPageChange={setPage}
      />

      <SessionDetailsModal
        isOpen={Boolean(detailSession)}
        onClose={() => setDetailSession(null)}
        session={detailSession}
        role="teacher"
        onStartHost={(s) => hostAccessMutation.mutate(s._id)}
        onJoinClass={(s) => joinAccessMutation.mutate(s._id)}
        onComplete={(s) => completeMutation.mutate(s._id)}
        onOpenAttendance={(s) => {
          setDetailSession(null);
          router.push(`/teacher-profile/attendance?sessionId=${s._id}`);
        }}
      />
    </div>
  );
}
