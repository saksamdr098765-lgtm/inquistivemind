"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Users,
  UserCheck,
  ClipboardList,
  BookOpen,
  Layers,
  GraduationCap,
  Video,
  Megaphone,
  Plus,
  Handshake,
  ArrowUpRight,
  UserPlus,
  CheckCircle2,
  Clock,
  Ban,
} from "lucide-react";

import DashboardSkeleton from "@/app/Skeletons/DashBoardSkeleton";
import { useAdminGetAllAnnoucements } from "@/Hooks/useAdminGetAllAnnouncements";
import { useAdminGetAllClasses } from "@/Hooks/useAdminGetAllClasses";
import { useAdminGetRecentActivities } from "@/Hooks/useAdminGetRecentEnrollments";
import { useAdminGetStats } from "@/Hooks/useAdminGetStats";
import { useAdminTutorApplications } from "@/Hooks/useAdminTutorApplications";
import { useAdminStudentRequirements } from "@/Hooks/useAdminStudentRequirements";
import { useAdminSessions } from "@/Hooks/useClassSessions";
import { formatISTDateTime } from "@/Utils/formatDate";
import { isSafeHttpMeetingUrl, mergeScheduleItems } from "@/Utils/mergeScheduleItems";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalStatCard from "@/app/Components/portal-ui/PortalStatCard";
import PortalTable from "@/app/Components/portal-ui/PortalTable";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";

const quickActions = [
  { label: "New Course", description: "Add curriculum", href: "/admin-panel/add-course", icon: BookOpen },
  { label: "Create Batch", description: "Schedule cohort", href: "/admin-panel/add-batch", icon: Layers },
  { label: "Add Student", description: "Direct enroll", href: "/admin-panel/add-student", icon: UserPlus },
  { label: "Add Teacher", description: "Onboard faculty", href: "/admin-panel/add-teacher", icon: GraduationCap },
  { label: "Announcement", description: "Broadcast notice", href: "/admin-panel/add-announcement", icon: Megaphone },
  { label: "Match Tutors", description: "Open console", href: "/admin-panel/matching", icon: Handshake },
];

export default function Dashboard() {
  const router = useRouter();
  const { data, isLoading: statsLoading } = useAdminGetStats();
  const { data: recentStudents, isLoading: activitiesLoading } = useAdminGetRecentActivities();
  const { data: classes, isLoading: classesLoading } = useAdminGetAllClasses();
  const { data: sessionsData, isLoading: sessionsLoading } = useAdminSessions({
    timeframe: "upcoming",
    status: "scheduled",
    limit: 5,
  });
  const { data: announcements, isLoading: announcementsLoading } = useAdminGetAllAnnoucements();
  const { data: pendingAppsData, isLoading: appsLoading } = useAdminTutorApplications(1, "", "pending", "");
  const { data: openReqsData, isLoading: reqsLoading } = useAdminStudentRequirements(1, "", "open", "", "");

  const isLoading = statsLoading || classesLoading || sessionsLoading || announcementsLoading || activitiesLoading;

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  const upcomingItems = mergeScheduleItems(
    sessionsData?.sessions || [],
    classes || [],
    { upcomingOnly: true, limit: 4 }
  );

  const pendingApps = pendingAppsData?.applications || [];
  const pendingAppsTotal = pendingAppsData?.pagination?.total ?? pendingApps.length;
  const openReqs = openReqsData?.requirements || [];
  const openReqsTotal = openReqsData?.pagination?.total ?? openReqs.length;

  const approvedStudents = data?.approvedStudents || 0;
  const pendingStudents = data?.pendingStudents || 0;
  const blockedStudents = data?.blockedStudents || 0;
  const statusTotal = Math.max(approvedStudents + pendingStudents + blockedStudents, 0);

  const primaryStats = [
    {
      title: "Total Students",
      value: data?.totalStudents || 0,
      subtitle: `${approvedStudents} approved`,
      icon: <Users className="h-4 w-4" />,
      colorScheme: "yellow",
      href: "/admin-panel/student",
    },
    {
      title: "Total Teachers",
      value: data?.totalTeachers || 0,
      subtitle: "Approved faculty",
      icon: <GraduationCap className="h-4 w-4" />,
      colorScheme: "slate",
      href: "/admin-panel/student",
    },
    {
      title: "Pending Applications",
      value: appsLoading ? "…" : pendingAppsTotal,
      subtitle: "Awaiting review",
      icon: <UserCheck className="h-4 w-4" />,
      colorScheme: "orange",
      href: "/admin-panel/tutor-applications",
    },
    {
      title: "Open Requirements",
      value: reqsLoading ? "…" : openReqsTotal,
      subtitle: "Ready for matching",
      icon: <ClipboardList className="h-4 w-4" />,
      colorScheme: "blue",
      href: "/admin-panel/student-requirements",
    },
    {
      title: "Active Courses",
      value: data?.totalCourses || 0,
      subtitle: `${data?.publishedCourses || 0} published`,
      icon: <BookOpen className="h-4 w-4" />,
      colorScheme: "emerald",
      href: "/admin-panel/courses",
    },
    {
      title: "Active Batches",
      value: data?.activeBatches ?? data?.totalBatches ?? 0,
      subtitle: `${data?.totalBatches || 0} total cohorts`,
      icon: <Layers className="h-4 w-4" />,
      colorScheme: "yellow",
      href: "/admin-panel/courses",
    },
  ];

  const recentColumns = [
    {
      header: "Student",
      key: "name",
      render: (student) => {
        const name = student?.name || student?.fullName || "Student";
        return (
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-yellow-200 bg-yellow-50 text-xs font-semibold text-yellow-900">
              {name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium text-slate-900">{name}</p>
              <p className="truncate text-[11px] text-slate-500">Recent enrollment</p>
            </div>
          </div>
        );
      },
    },
    {
      header: "Course",
      key: "course",
      render: (student) => (
        <span className="block max-w-[200px] truncate text-[13px] text-slate-700">
          {student?.course || "—"}
        </span>
      ),
    },
    {
      header: "Batch",
      key: "batch",
      render: (student) => (
        <span className="block max-w-[160px] truncate text-xs text-slate-500">
          {student?.batch || "—"}
        </span>
      ),
    },
    {
      header: "Status",
      key: "status",
      align: "right",
      render: (student) => (
        <PortalBadge variant={student?.status || "default"} size="sm">
          {student?.status || "active"}
        </PortalBadge>
      ),
    },
  ];

  const pct = (val) => (statusTotal > 0 ? Math.round((val / statusTotal) * 100) : 0);

  return (
    <div className="space-y-5 sm:space-y-6">
      <PortalPageHeader
        title="Dashboard"
        description="Live overview of admissions, tutor applications, student requirements, and academy operations."
        actions={
          <>
            <PortalButton
              variant="outline"
              size="sm"
              icon={Handshake}
              onClick={() => router.push("/admin-panel/matching")}
              className="flex-1 sm:flex-initial"
            >
              Matching Console
            </PortalButton>
            <PortalButton
              variant="primary"
              size="sm"
              icon={Plus}
              onClick={() => router.push("/admin-panel/add-course")}
              className="flex-1 sm:flex-initial"
            >
              New Course
            </PortalButton>
          </>
        }
      />

      {/* Real KPI Grid */}
      <section aria-label="Academy statistics" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 sm:gap-4">
        {primaryStats.map((item) => (
          <PortalStatCard
            key={item.title}
            title={item.title}
            value={item.value}
            subtitle={item.subtitle}
            icon={item.icon}
            colorScheme={item.colorScheme}
            href={item.href}
          />
        ))}
      </section>

      {/* Real Account Breakdown & Quick Actions */}
      <div className="grid gap-4 lg:grid-cols-3 sm:gap-5">
        <PortalCard
          className="lg:col-span-2"
          header="Student Account Overview"
          description="Live approval and access status across registered students."
          action={
            <Link
              href="/admin-panel/student"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900"
            >
              <span>Manage users</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          {/* Proportional status bar */}
          <div className="space-y-4">
            <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              {statusTotal > 0 ? (
                <>
                  {approvedStudents > 0 && (
                    <div
                      className="h-full bg-emerald-500 transition-all"
                      style={{ width: `${(approvedStudents / statusTotal) * 100}%` }}
                      title={`Approved: ${approvedStudents}`}
                    />
                  )}
                  {pendingStudents > 0 && (
                    <div
                      className="h-full bg-yellow-400 transition-all"
                      style={{ width: `${(pendingStudents / statusTotal) * 100}%` }}
                      title={`Pending: ${pendingStudents}`}
                    />
                  )}
                  {blockedStudents > 0 && (
                    <div
                      className="h-full bg-rose-500 transition-all"
                      style={{ width: `${(blockedStudents / statusTotal) * 100}%` }}
                      title={`Blocked: ${blockedStudents}`}
                    />
                  )}
                </>
              ) : null}
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
              <div className="flex items-center justify-between rounded-lg border border-slate-200/80 bg-slate-50/50 px-3.5 py-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span className="text-xs font-medium text-slate-600">Approved</span>
                </div>
                <div className="text-right">
                  <p className="text-base font-semibold tabular-nums text-slate-900 leading-none">
                    {approvedStudents}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-400 tabular-nums">
                    {pct(approvedStudents)}%
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-slate-200/80 bg-slate-50/50 px-3.5 py-3">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-amber-500" />
                  <span className="text-xs font-medium text-slate-600">Pending</span>
                </div>
                <div className="text-right">
                  <p className="text-base font-semibold tabular-nums text-slate-900 leading-none">
                    {pendingStudents}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-400 tabular-nums">
                    {pct(pendingStudents)}%
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-slate-200/80 bg-slate-50/50 px-3.5 py-3">
                <div className="flex items-center gap-2">
                  <Ban className="h-4 w-4 shrink-0 text-rose-500" />
                  <span className="text-xs font-medium text-slate-600">Blocked</span>
                </div>
                <div className="text-right">
                  <p className="text-base font-semibold tabular-nums text-slate-900 leading-none">
                    {blockedStudents}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-400 tabular-nums">
                    {pct(blockedStudents)}%
                  </p>
                </div>
              </div>
            </div>

            {/* Matching & Admissions Pipeline Strip */}
            <div className="grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4 sm:grid-cols-2">
              <Link
                href="/admin-panel/tutor-applications"
                className="flex items-center justify-between rounded-lg border border-slate-200/80 bg-white px-3.5 py-2.5 transition-colors hover:border-yellow-300 hover:bg-yellow-50/30"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <UserCheck className="h-4 w-4 shrink-0 text-yellow-600" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-900">
                      Tutor Vetting Queue
                    </p>
                    <p className="truncate text-[11px] text-slate-500">
                      {pendingAppsTotal} pending application{pendingAppsTotal === 1 ? "" : "s"}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" />
              </Link>

              <Link
                href="/admin-panel/matching"
                className="flex items-center justify-between rounded-lg border border-slate-200/80 bg-white px-3.5 py-2.5 transition-colors hover:border-yellow-300 hover:bg-yellow-50/30"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Handshake className="h-4 w-4 shrink-0 text-yellow-600" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-900">
                      Tutor Matching Queue
                    </p>
                    <p className="truncate text-[11px] text-slate-500">
                      {openReqsTotal} open student requirement{openReqsTotal === 1 ? "" : "s"}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" />
              </Link>
            </div>
          </div>
        </PortalCard>

        <PortalCard header="Quick Actions" description="Common administrative shortcuts.">
          <div className="grid grid-cols-2 gap-2">
            {quickActions.map(({ label, description, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                className="group flex flex-col gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50/50 p-3 transition-colors hover:border-yellow-300 hover:bg-yellow-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/60"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors group-hover:border-yellow-300 group-hover:bg-yellow-400 group-hover:text-slate-950">
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900 leading-tight">{label}</p>
                  <p className="text-[10px] text-slate-500 leading-tight mt-0.5">{description}</p>
                </div>
              </Link>
            ))}
          </div>
        </PortalCard>
      </div>

      {/* Recent Admissions Queue: Pending Applications & Open Requirements */}
      <div className="grid gap-4 lg:grid-cols-2 sm:gap-5">
        <PortalCard
          header="Recent Tutor Applications"
          description="Pending teacher applications awaiting review."
          action={
            <Link
              href="/admin-panel/tutor-applications"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900"
            >
              <span>View all</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          {appsLoading ? (
            <div className="space-y-2.5 animate-pulse">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-12 rounded-lg bg-slate-100" />
              ))}
            </div>
          ) : pendingApps.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-500">
              No pending tutor applications right now.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {pendingApps.slice(0, 4).map((app) => (
                <Link
                  key={app._id}
                  href={`/admin-panel/tutor-applications/${app._id}`}
                  className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0 transition-colors hover:bg-slate-50/70 -mx-2 px-2 rounded-lg"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-700">
                      {app.fullName?.charAt(0)?.toUpperCase() || "T"}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-medium text-slate-900">
                        {app.fullName}
                      </p>
                      <p className="truncate text-[11px] text-slate-500">
                        {app.subject || "Subject not set"}
                        {app.mode ? ` • ${app.mode}` : ""}
                      </p>
                    </div>
                  </div>
                  <PortalBadge variant={app.status || "pending"} size="sm">
                    {app.status || "pending"}
                  </PortalBadge>
                </Link>
              ))}
            </div>
          )}
        </PortalCard>

        <PortalCard
          header="Recent Student Requirements"
          description="Open tutoring enquiries ready for matching."
          action={
            <Link
              href="/admin-panel/student-requirements"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900"
            >
              <span>View all</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          {reqsLoading ? (
            <div className="space-y-2.5 animate-pulse">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-12 rounded-lg bg-slate-100" />
              ))}
            </div>
          ) : openReqs.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-500">
              No open student requirements right now.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {openReqs.slice(0, 4).map((req) => (
                <Link
                  key={req._id}
                  href={`/admin-panel/student-requirements/${req._id}`}
                  className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0 transition-colors hover:bg-slate-50/70 -mx-2 px-2 rounded-lg"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-yellow-200 bg-yellow-50 text-xs font-semibold text-yellow-900">
                      {req.name?.charAt(0)?.toUpperCase() || "S"}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-medium text-slate-900">
                        {req.name}
                        {req.referenceCode && (
                          <span className="ml-1.5 font-mono text-[10px] text-slate-400">
                            {req.referenceCode}
                          </span>
                        )}
                      </p>
                      <p className="truncate text-[11px] text-slate-500">
                        {req.subject || "Subject not set"}
                        {req.mode ? ` • ${req.mode}` : ""}
                      </p>
                    </div>
                  </div>
                  <PortalBadge variant={req.status || "open"} size="sm">
                    {req.status || "open"}
                  </PortalBadge>
                </Link>
              ))}
            </div>
          )}
        </PortalCard>
      </div>

      {/* Recent Enrollments & Live Schedule */}
      <div className="grid gap-4 lg:grid-cols-3 sm:gap-5">
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm sm:text-[15px] font-semibold text-slate-900">
                Recent Student Enrollments
              </h2>
              <p className="text-xs text-slate-500">Latest cohort registrations</p>
            </div>
            <PortalButton
              variant="outline"
              size="sm"
              onClick={() => router.push("/admin-panel/student")}
            >
              View all
            </PortalButton>
          </div>

          <PortalTable
            columns={recentColumns}
            data={recentStudents || []}
            emptyTitle="No recent enrollments"
            emptyDescription="New student registrations will appear here."
            renderMobileCard={(student) => {
              const name = student?.name || student?.fullName || "Student";
              return (
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-yellow-200 bg-yellow-50 text-xs font-semibold text-yellow-900">
                        {name.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-900">{name}</p>
                        <p className="truncate text-xs text-slate-500">{student?.course || "—"}</p>
                      </div>
                    </div>
                    <PortalBadge variant={student?.status || "default"} size="sm">
                      {student?.status || "active"}
                    </PortalBadge>
                  </div>
                  <div className="border-t border-slate-100 pt-2 text-xs text-slate-500">
                    Batch: <span className="font-medium text-slate-700">{student?.batch || "—"}</span>
                  </div>
                </div>
              );
            }}
          />
        </div>

        <div className="space-y-4 sm:space-y-5">
          <PortalCard
            header="Live Classes"
            description="Upcoming scheduled sessions."
            action={
              <Link
                href="/admin-panel/sessions"
                className="inline-flex items-center gap-1 text-xs font-medium text-yellow-700 hover:text-yellow-800"
              >
                View all
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            }
          >
            {upcomingItems.length > 0 ? (
              <div className="divide-y divide-slate-100">
                {upcomingItems.map((item) => {
                  const canJoin = isSafeHttpMeetingUrl(item.meetingLink);
                  return (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <p className="truncate text-[13px] font-medium text-slate-900">
                            {item.title}
                          </p>
                          {item.source === "session" && (
                            <PortalBadge variant="yellow" size="sm" dot={false}>
                              Session
                            </PortalBadge>
                          )}
                        </div>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          {item.displayDateTime}
                        </p>
                      </div>
                      {canJoin && (
                        <a
                          href={item.meetingLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Join ${item.title}`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-yellow-400/50 bg-yellow-400 text-slate-950 transition-colors hover:bg-yellow-300"
                        >
                          <Video className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-5 text-center">
                <Video className="mx-auto h-5 w-5 text-slate-300" />
                <p className="mt-2 text-xs font-medium text-slate-600">No upcoming classes</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Scheduled live sessions will appear here.
                </p>
              </div>
            )}
          </PortalCard>

          <PortalCard header="Recent Announcements" description="Latest broadcasts sent.">
            {announcements?.length > 0 ? (
              <div className="divide-y divide-slate-100">
                {announcements.slice(0, 3).map((item) => (
                  <div
                    key={item?._id || item?.title}
                    className="py-2.5 first:pt-0 last:pb-0"
                  >
                    <p className="truncate text-[13px] font-medium text-slate-900">
                      {item?.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {formatISTDateTime(item?.publishAt || item?.createdAt)}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-5 text-center">
                <Megaphone className="mx-auto h-5 w-5 text-slate-300" />
                <p className="mt-2 text-xs font-medium text-slate-600">No announcements</p>
                <p className="mt-0.5 text-[11px] text-slate-400">You are all caught up.</p>
              </div>
            )}
          </PortalCard>
        </div>
      </div>
    </div>
  );
}
