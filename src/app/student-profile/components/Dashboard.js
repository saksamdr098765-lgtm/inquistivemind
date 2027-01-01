"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Megaphone,
  Video,
  Users,
  StickyNote,
  FileText,
  BookOpen,
  UserCircle,
  Layers,
  ExternalLink,
} from "lucide-react";

import { useStudentsAllAnnouncements } from "@/Hooks/useStudentAllAnnoucements";
import { useStudentsAllClasses } from "@/Hooks/useStudentAllClasses";
import { useStudentStatics } from "@/Hooks/useStudentsStatics";
import { useStudentSessions } from "@/Hooks/useClassSessions";
import capitalizeFirstLetter from "@/Utils/captilizeFirstLetter";
import { formatISTDateTime } from "@/Utils/formatDate";
import { isSafeHttpMeetingUrl, mergeScheduleItems } from "@/Utils/mergeScheduleItems";

import DashboardSkeleton from "@/app/Skeletons/DashBoardSkeleton";
import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalStatCard from "@/app/Components/portal-ui/PortalStatCard";
import PortalProgressBar from "@/app/Components/portal-ui/PortalProgressBar";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";

function calculateStudentCompletion(user, profile) {
  const checks = [
    Boolean(user?.fullName?.trim()),
    Boolean(user?.phone?.trim()),
    Boolean(profile?.dateOfBirth),
    Boolean(profile?.gender?.trim()),
    Boolean(profile?.languageLevel?.trim()),
    Boolean(profile?.address?.city?.trim()),
    Boolean(
      profile?.guardian?.phone?.trim() ||
        profile?.guardian?.fatherName?.trim() ||
        profile?.guardian?.guardianName?.trim()
    ),
    Boolean(profile?.emergencyContact?.phone?.trim()),
  ];
  const completed = checks.filter(Boolean).length;
  return {
    completed,
    total: checks.length,
    percent: Math.round((completed / checks.length) * 100),
  };
}

export default function Dashboard({ user, profile }) {
  const { data: announcements, isLoading: announcementsLoading } =
    useStudentsAllAnnouncements();
  const { data: classes, isLoading: classesLoading } = useStudentsAllClasses();
  const { data: sessionsData, isLoading: sessionsLoading } = useStudentSessions({
    timeframe: "upcoming",
    status: "scheduled",
    limit: 5,
  });
  const { data: statics, isLoading: staticsLoading } = useStudentStatics();
  const router = useRouter();

  if (announcementsLoading || classesLoading || sessionsLoading || staticsLoading) {
    return <DashboardSkeleton />;
  }

  const upcomingItems = mergeScheduleItems(
    sessionsData?.sessions || [],
    classes || [],
    { upcomingOnly: true, limit: 4 }
  );
  const totalUpcomingCount =
    (sessionsData?.summary?.upcoming || 0) + (statics?.classes || 0);
  const safeAnnouncements = announcements || [];
  const completion = calculateStudentCompletion(user, profile);

  return (
    <div className="space-y-5">
      <PortalPageHeader
        title={`Welcome, ${capitalizeFirstLetter(user?.fullName || "Student")}`}
        description="Track your enrolled batches, upcoming live classes, study notes, and academy updates."
        meta={
          profile?.languageLevel ? (
            <PortalBadge variant="yellow" size="sm">
              {profile.languageLevel}
            </PortalBadge>
          ) : null
        }
        actions={
          <PortalButton
            variant="primary"
            size="sm"
            icon={ArrowRight}
            iconPosition="right"
            onClick={() => router.push("/student-profile/batches")}
          >
            My batches
          </PortalButton>
        }
      />

      {/* Real Stats Grid */}
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <PortalStatCard
          title="Upcoming classes"
          value={totalUpcomingCount}
          icon={<Video className="h-4 w-4" />}
          colorScheme="yellow"
          href="/student-profile/sessions"
        />
        <PortalStatCard
          title="Batches"
          value={statics?.batches || 0}
          icon={<Users className="h-4 w-4" />}
          colorScheme="blue"
          href="/student-profile/batches"
        />
        <PortalStatCard
          title="Class notes"
          value={statics?.notesCount || 0}
          icon={<StickyNote className="h-4 w-4" />}
          colorScheme="slate"
          href="/student-profile/classes"
        />
        <PortalStatCard
          title="PDF resources"
          value={statics?.pdfsCount || 0}
          icon={<FileText className="h-4 w-4" />}
          colorScheme="emerald"
          href="/student-profile/classes"
        />
      </section>

      {/* Profile Completion & Account Summary */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <PortalCard
          header="Profile completion"
          description="Keep your contact, address, and emergency details up to date."
          className="lg:col-span-2"
          action={
            <Link
              href="/student-profile/profile"
              className="inline-flex items-center gap-1 text-xs font-medium text-yellow-700 hover:text-yellow-800"
            >
              Update profile
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          <PortalProgressBar
            progress={completion.percent}
            label={`${completion.completed} of ${completion.total} details completed`}
          />
        </PortalCard>

        <PortalCard header="Account status">
          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500">Status</span>
              <PortalBadge variant={user?.status || "active"} size="sm">
                {user?.status || "active"}
              </PortalBadge>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
              <span className="text-slate-500">Approval</span>
              <PortalBadge variant={user?.approvalStatus || "approved"} size="sm">
                {user?.approvalStatus || "approved"}
              </PortalBadge>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
              <span className="text-slate-500">Level</span>
              <span className="font-medium text-slate-800">
                {profile?.languageLevel || "Not set"}
              </span>
            </div>
          </div>
        </PortalCard>
      </div>

      {/* Live Classes & Announcements */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <PortalCard
          header="Upcoming live classes"
          action={
            <Link
              href="/student-profile/sessions"
              className="inline-flex items-center gap-1 text-xs font-medium text-yellow-700 hover:text-yellow-800"
            >
              My sessions
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
          noPadding
        >
          {upcomingItems.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {upcomingItems.map((item) => {
                const canJoin = isSafeHttpMeetingUrl(item.meetingLink);
                return (
                  <div
                    key={item.key}
                    className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between hover:bg-slate-50/60 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <PortalBadge variant={item.status || "scheduled"} size="sm">
                          {item.status || "scheduled"}
                        </PortalBadge>
                        {item.source === "session" && (
                          <PortalBadge variant="yellow" size="sm" dot={false}>
                            Session
                          </PortalBadge>
                        )}
                        <span className="text-[11px] text-slate-400">
                          {item.displayDateTime}
                        </span>
                      </div>
                      <h4 className="mt-1 truncate text-sm font-medium text-slate-900">
                        {item.title}
                      </h4>
                    </div>

                    {canJoin && (
                      <a
                        href={item.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-yellow-500/40 bg-yellow-400 px-3.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-yellow-300"
                      >
                        Join class
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <PortalEmptyState
              icon={Video}
              title="No upcoming classes"
              description="No live sessions are scheduled right now. Check back later."
            />
          )}
        </PortalCard>

        <PortalCard header="Academy announcements" noPadding>
          {safeAnnouncements.length > 0 ? (
            <div className="max-h-96 divide-y divide-slate-100 overflow-y-auto">
              {safeAnnouncements.map((item) => (
                <div key={item._id} className="space-y-1 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                    <span className="font-medium text-slate-600">
                      {item.createdBy?.fullName || "Academy Admin"}
                    </span>
                    <span>{formatISTDateTime(item.createdAt)}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {item.message}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <PortalEmptyState
              icon={Megaphone}
              title="No announcements"
              description="You are all caught up for now."
            />
          )}
        </PortalCard>
      </div>

      {/* Quick Access */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          {
            href: "/student-profile/batches",
            title: "My batches",
            desc: "Schedules and rooms",
            icon: Layers,
          },
          {
            href: "/student-profile/courses",
            title: "My courses",
            desc: "Enrolled curriculum",
            icon: BookOpen,
          },
          {
            href: "/student-profile/profile",
            title: "My profile",
            desc: "Personal & guardian info",
            icon: UserCircle,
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
