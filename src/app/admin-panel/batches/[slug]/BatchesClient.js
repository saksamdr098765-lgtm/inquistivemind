"use client";

import { useRouter } from "next/navigation";
import {
  Layers,
  Plus,
  Users,
  GraduationCap,
  Eye,
  Pencil,
  ArrowLeft,
} from "lucide-react";

import { useAdminGetAllBatches } from "@/Hooks/useAdminGetBatches";
import BatchesSkeleton from "@/app/Skeletons/BatchSkeleton";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalStatCard from "@/app/Components/portal-ui/PortalStatCard";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";

export default function BatchesClient({ slug }) {
  const router = useRouter();
  const { data: batches, isLoading } = useAdminGetAllBatches(slug);

  if (isLoading) return <BatchesSkeleton />;

  const totalStudents =
    batches?.reduce((sum, batch) => sum + (batch?.students?.length || 0), 0) || 0;
  const totalTrainers =
    batches?.reduce((sum, batch) => sum + (batch?.trainers?.length || 0), 0) || 0;
  const courseTitle = batches?.[0]?.course?.title || slug?.replace(/-/g, " ");

  return (
    <div className="space-y-5">
      <PortalPageHeader
        title="Course Batches"
        description={
          courseTitle
            ? `Manage schedules, students, and trainers for ${courseTitle}.`
            : "Schedule timings and assign students and trainers to batches."
        }
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Courses", href: "/admin-panel/courses" },
          { label: "Batches" },
        ]}
        meta={
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
            {batches?.length || 0}
          </span>
        }
        actions={
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <PortalButton
              variant="outline"
              size="sm"
              icon={ArrowLeft}
              onClick={() => router.push("/admin-panel/courses")}
              className="flex-1 sm:flex-none"
            >
              Courses
            </PortalButton>
            <PortalButton
              variant="primary"
              size="sm"
              icon={Plus}
              onClick={() => router.push("/admin-panel/add-batch")}
              className="flex-1 sm:flex-none"
            >
              New batch
            </PortalButton>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <PortalStatCard
          title="Total batches"
          value={batches?.length || 0}
          icon={<Layers className="h-4 w-4" />}
          colorScheme="yellow"
        />
        <PortalStatCard
          title="Enrolled students"
          value={totalStudents}
          icon={<Users className="h-4 w-4" />}
          colorScheme="emerald"
        />
        <PortalStatCard
          title="Assigned trainers"
          value={totalTrainers}
          icon={<GraduationCap className="h-4 w-4" />}
          colorScheme="blue"
        />
      </div>

      {batches && batches.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {batches.map((batch) => (
            <div
              key={batch._id}
              className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-150 hover:border-slate-300 hover:shadow-[0_4px_12px_rgba(15,23,42,0.06)]"
            >
              <div>
                <div className="flex items-start justify-between gap-2.5">
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[15px] font-semibold text-slate-900">
                      {batch.name}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-slate-500">
                      {batch.course?.title}
                    </p>
                  </div>
                  <PortalBadge variant={batch.status} size="sm">
                    {batch.status}
                  </PortalBadge>
                </div>

                <div className="mt-2.5">
                  <PortalBadge
                    variant={batch.enrollmentOpen ? "active" : "blocked"}
                    size="sm"
                  >
                    {batch.enrollmentOpen ? "Enrollment open" : "Enrollment closed"}
                  </PortalBadge>
                </div>

                <p className="mt-3 line-clamp-2 min-h-[32px] text-xs leading-relaxed text-slate-500">
                  {batch.description || "No batch description provided."}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <div className="rounded-lg border border-slate-200/70 bg-slate-50/70 p-2.5">
                    <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                      Students
                    </p>
                    <p className="mt-0.5 text-sm font-semibold tabular-nums text-slate-900">
                      {batch.students?.length || 0} / {batch.maxStudents}
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-200/70 bg-slate-50/70 p-2.5">
                    <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                      Trainers
                    </p>
                    <p className="mt-0.5 text-sm font-semibold tabular-nums text-slate-800">
                      {batch.trainers?.length || 0}
                    </p>
                  </div>
                </div>

                <div className="mt-3 space-y-1.5 rounded-lg border border-slate-100 bg-slate-50/60 p-3 text-xs">
                  <div className="flex items-start justify-between gap-2 text-slate-500">
                    <span className="shrink-0">Days</span>
                    <span className="text-right font-medium text-slate-800">
                      {batch?.schedule?.days?.length
                        ? batch.schedule.days.join(", ")
                        : "Not set"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-slate-500">
                    <span className="shrink-0">Timing</span>
                    <span className="font-medium tabular-nums text-slate-800">
                      {batch?.schedule?.startTime || "--"} –{" "}
                      {batch?.schedule?.endTime || "--"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-slate-500">
                    <span className="shrink-0">Platform</span>
                    <span className="font-medium capitalize text-slate-800">
                      {batch.meetingPlatform || "—"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3.5">
                <button
                  type="button"
                  onClick={() =>
                    router.push(
                      `/admin-panel/batches/${slug}/batch?batchId=${batch._id}`
                    )
                  }
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5 text-slate-400" />
                  Details
                </button>

                <button
                  type="button"
                  onClick={() =>
                    router.push(
                      `/admin-panel/batches/${slug}/edit-batch?batchId=${batch._id}`
                    )
                  }
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-yellow-500/40 bg-yellow-400 text-xs font-semibold text-slate-950 transition-colors hover:bg-yellow-300 cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200/80 bg-white">
          <PortalEmptyState
            icon={Layers}
            title="No batches found"
            description="Create a batch for this course to assign students and schedule live classes."
            actionText="Create batch"
            onAction={() => router.push("/admin-panel/add-batch")}
          />
        </div>
      )}
    </div>
  );
}
