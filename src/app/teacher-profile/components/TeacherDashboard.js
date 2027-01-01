"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Users,
  Video,
  GraduationCap,
  BookOpen,
  ArrowRight,
  ExternalLink,
  UserCircle,
  Settings,
  Layers,
  Globe,
  EyeOff,
} from "lucide-react";

import capitalizeFirstLetter from "@/Utils/captilizeFirstLetter";
import { useTeacherStats } from "@/Hooks/useTeacherStats";
import { useTeacherClasses } from "@/Hooks/useTeacherClasses";
import { useTeacherBatches } from "@/Hooks/useTeacherBatches";
import { useTeacherSessions } from "@/Hooks/useClassSessions";
import { isSafeHttpMeetingUrl, mergeScheduleItems } from "@/Utils/mergeScheduleItems";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalStatCard from "@/app/Components/portal-ui/PortalStatCard";
import PortalProgressBar from "@/app/Components/portal-ui/PortalProgressBar";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";
import DashboardSkeleton from "@/app/Skeletons/DashBoardSkeleton";

function calculateTeacherCompletion(user, profile) {
  const checks = [
    Boolean(user?.fullName?.trim()),
    Boolean(user?.phone?.trim()),
    Boolean(profile?.city?.trim()),
    Boolean(profile?.subject?.trim()),
    Boolean(profile?.qualification?.trim()),
    Boolean(profile?.experience?.trim()),
    Boolean(profile?.studentLevel?.trim()),
    Boolean(profile?.mode?.trim()),
    Boolean(profile?.bio?.trim()),
    Array.isArray(profile?.availability) && profile.availability.length > 0,
    Array.isArray(profile?.timeSlot) && profile.timeSlot.length > 0,
  ];
  const completed = checks.filter(Boolean).length;
  return {
    completed,
    total: checks.length,
    percent: Math.round((completed / checks.length) * 100),
  };
}

export default function TeacherDashboard({ user, profile }) {
  const router = useRouter();
  const { data: stats, isLoading: statsLoading } = useTeacherStats();
  const { data: classes, isLoading: classesLoading } = useTeacherClasses();
  const { data: teacherSessionsData, isLoading: sessionsLoading } = useTeacherSessions({
    timeframe: "upcoming",
    status: "scheduled",
    limit: 5,
  });
  const { data: batches, isLoading: batchesLoading } = useTeacherBatches();

  if (statsLoading || classesLoading || sessionsLoading || batchesLoading) {
    return <DashboardSkeleton />;
  }

  const upcomingClasses = mergeScheduleItems(
    teacherSessionsData?.sessions || [],
    classes || [],
    { upcomingOnly: true, limit: 4 }
  );
  const activeBatches = (batches || []).slice(0, 4);
  const completion = calculateTeacherCompletion(user, profile);

  return (
    <div className="space-y-5">
      <PortalPageHeader
        title={`Welcome, ${capitalizeFirstLetter(user?.fullName || "Instructor")}`}
        description="View your assigned batches, upcoming live classes, enrolled students, and profile status."
        meta={
          user?.approvalStatus ? (
            <PortalBadge variant={user.approvalStatus} size="sm">
              {user.approvalStatus}
            </PortalBadge>
          ) : null
        }
        actions={
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <PortalButton
              variant="outline"
              size="sm"
              icon={Layers}
              onClick={() => router.push("/teacher-profile/batches")}
              className="flex-1 sm:flex-none"
            >
              My batches
            </PortalButton>
            <PortalButton
              variant="primary"
              size="sm"
              icon={Video}
              onClick={() => router.push("/teacher-profile/classes")}
              className="flex-1 sm:flex-none"
            >
              Live classes
            </PortalButton>
          </div>
        }
      />

      {/* Real KPI Metrics */}
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <PortalStatCard
          title="Assigned batches"
          value={stats?.batches || 0}
          icon={<Layers className="h-4 w-4" />}
          colorScheme="yellow"
          href="/teacher-profile/batches"
        />
        <PortalStatCard
          title="Scheduled classes"
          value={stats?.classes || 0}
          icon={<Video className="h-4 w-4" />}
          colorScheme="blue"
          href="/teacher-profile/classes"
        />
        <PortalStatCard
          title="Enrolled students"
          value={stats?.students || 0}
          icon={<Users className="h-4 w-4" />}
          colorScheme="emerald"
          href="/teacher-profile/students"
        />
        <PortalStatCard
          title="Courses taught"
          value={stats?.courses || 0}
          icon={<BookOpen className="h-4 w-4" />}
          colorScheme="slate"
          href="/teacher-profile/courses"
        />
      </section>

      {/* Profile Readiness & Directory Visibility */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <PortalCard
          header="Profile completion"
          description="Keeping your teaching profile complete helps admins match you accurately."
          className="lg:col-span-2"
          action={
            <Link
              href="/teacher-profile/profile"
              className="inline-flex items-center gap-1 text-xs font-medium text-yellow-700 hover:text-yellow-800"
            >
              Edit profile
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          <div className="space-y-3">
            <PortalProgressBar
              progress={completion.percent}
              label={`${completion.completed} of ${completion.total} fields completed`}
            />
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              {profile?.subject && (
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-medium text-slate-700">
                  {profile.subject}
                </span>
              )}
              {profile?.mode && (
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-slate-600">
                  {profile.mode}
                </span>
              )}
              {profile?.city && (
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-slate-600">
                  {profile.city}
                </span>
              )}
            </div>
          </div>
        </PortalCard>

        <PortalCard
          header="Account status"
          description="Verification and public listing status."
        >
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500">Approval status</span>
              <PortalBadge variant={user?.approvalStatus || "pending"} size="sm">
                {user?.approvalStatus || "pending"}
              </PortalBadge>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
              <span className="text-slate-500">Account status</span>
              <PortalBadge variant={user?.status || "active"} size="sm">
                {user?.status || "active"}
              </PortalBadge>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
              <span className="text-slate-500">Public directory</span>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                  profile?.isPublished
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-slate-200 bg-slate-50 text-slate-500"
                }`}
              >
                {profile?.isPublished ? (
                  <>
                    <Globe className="h-3 w-3" /> Published
                  </>
                ) : (
                  <>
                    <EyeOff className="h-3 w-3" /> Private
                  </>
                )}
              </span>
            </div>
          </div>
        </PortalCard>
      </div>

      {/* Upcoming Classes & Assigned Batches */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <PortalCard
          header="Upcoming live classes"
          action={
            <Link
              href="/teacher-profile/sessions"
              className="inline-flex items-center gap-1 text-xs font-medium text-yellow-700 hover:text-yellow-800"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
          noPadding
        >
          {upcomingClasses.length === 0 ? (
            <PortalEmptyState
              icon={Video}
              title="No upcoming classes"
              description="No upcoming sessions or live class links are scheduled yet."
              actionText="Go to live classes"
              onAction={() => router.push("/teacher-profile/classes")}
            />
          ) : (
            <div className="divide-y divide-slate-100">
              {upcomingClasses.map((cls) => {
                const canLaunch = isSafeHttpMeetingUrl(cls.meetingLink);
                return (
                  <div
                    key={cls.key}
                    className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between hover:bg-slate-50/60 transition-colors"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-yellow-200 bg-yellow-50 text-yellow-700">
                        <Video className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h4 className="truncate text-sm font-medium text-slate-900">
                            {cls.title}
                          </h4>
                          {cls.source === "session" && (
                            <PortalBadge variant="yellow" size="sm" dot={false}>
                              Session
                            </PortalBadge>
                          )}
                          <PortalBadge
                            variant={cls.status === "live" ? "active" : cls.status || "scheduled"}
                            size="sm"
                          >
                            {cls.status || "scheduled"}
                          </PortalBadge>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-slate-500">
                          {cls.batchName || "Assigned batch"} • {cls.displayDateTime}
                        </p>
                      </div>
                    </div>

                    {canLaunch && (
                      <a
                        href={cls.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-8 shrink-0 items-center justify-center gap-1 rounded-lg border border-yellow-500/40 bg-yellow-400 px-3 text-xs font-semibold text-slate-950 transition-colors hover:bg-yellow-300"
                      >
                        Launch
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </PortalCard>

        <PortalCard
          header="Assigned batches"
          action={
            <Link
              href="/teacher-profile/batches"
              className="inline-flex items-center gap-1 text-xs font-medium text-yellow-700 hover:text-yellow-800"
            >
              Manage
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
          noPadding
        >
          {activeBatches.length === 0 ? (
            <PortalEmptyState
              icon={Layers}
              title="No batches assigned yet"
              description="Once an administrator assigns you to a batch, it will appear here."
            />
          ) : (
            <div className="divide-y divide-slate-100">
              {activeBatches.map((batch) => (
                <Link
                  key={batch._id}
                  href={`/teacher-profile/classes?batchId=${batch._id}`}
                  className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-slate-50/70"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {batch.name}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-slate-500">
                      {batch.course?.title || "Language course"} •{" "}
                      {batch.students?.length || 0} students •{" "}
                      <span className="capitalize">
                        {batch.meetingPlatform || "Zoom"}
                      </span>
                    </p>
                  </div>
                  <PortalBadge
                    variant={batch.status === "active" ? "active" : batch.status || "upcoming"}
                    size="sm"
                  >
                    {batch.status || "active"}
                  </PortalBadge>
                </Link>
              ))}
            </div>
          )}
        </PortalCard>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          {
            href: "/teacher-profile/profile",
            title: "My profile",
            desc: "Credentials & availability",
            icon: UserCircle,
          },
          {
            href: "/teacher-profile/students",
            title: "My students",
            desc: "Enrolled batch roster",
            icon: GraduationCap,
          },
          {
            href: "/teacher-profile/settings",
            title: "Settings",
            desc: "Account preferences",
            icon: Settings,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all hover:border-yellow-300"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 text-slate-600">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {item.title}
                  </p>
                  <p className="truncate text-xs text-slate-500">{item.desc}</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
