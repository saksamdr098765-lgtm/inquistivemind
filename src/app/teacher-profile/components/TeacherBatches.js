"use client";

import { useRouter } from "next/navigation";
import { Layers, Users, Video } from "lucide-react";

import { useTeacherBatches } from "@/Hooks/useTeacherBatches";
import BatchesSkeleton from "@/app/Skeletons/BatchSkeleton";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalStatCard from "@/app/Components/portal-ui/PortalStatCard";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";

export default function TeacherBatches() {
  const router = useRouter();
  const { data: batches, isLoading } = useTeacherBatches();

  if (isLoading) return <BatchesSkeleton />;

  const safeBatches = batches || [];
  const activeCount = safeBatches.filter((b) => b.status === "active").length;
  const totalStudents = safeBatches.reduce(
    (acc, b) => acc + (b.students?.length || 0),
    0
  );

  return (
    <div className="space-y-5">
      <PortalPageHeader
        title="My Batches"
        description="View your assigned classrooms, timetables, meeting platforms, and enrolled student counts."
        breadcrumbs={[
          { label: "Dashboard", href: "/teacher-profile/dashboard" },
          { label: "My Batches" },
        ]}
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <PortalStatCard
          title="Assigned batches"
          value={safeBatches.length}
          icon={<Layers className="h-4 w-4" />}
          colorScheme="yellow"
        />
        <PortalStatCard
          title="Active batches"
          value={activeCount}
          icon={<Video className="h-4 w-4" />}
          colorScheme="emerald"
        />
        <PortalStatCard
          title="Total students"
          value={totalStudents}
          icon={<Users className="h-4 w-4" />}
          colorScheme="blue"
        />
      </div>

      {safeBatches.length === 0 ? (
        <PortalCard>
          <PortalEmptyState
            icon={Layers}
            title="No assigned batches yet"
            description="When an academy administrator assigns you to a batch, it will appear here."
          />
        </PortalCard>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {safeBatches.map((batch) => (
            <div
              key={batch._id}
              className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all hover:border-slate-300"
            >
              <div>
                <div className="flex items-start justify-between gap-2.5">
                  <div className="min-w-0">
                    <h3 className="truncate text-[15px] font-semibold text-slate-900">
                      {batch.name}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-slate-500">
                      {batch.course?.title || "Language course"}
                    </p>
                  </div>
                  <PortalBadge
                    variant={batch.status === "active" ? "active" : batch.status || "upcoming"}
                    size="sm"
                  >
                    {batch.status || "upcoming"}
                  </PortalBadge>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-lg border border-slate-200/70 bg-slate-50/70 p-2.5">
                    <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">
                      Students
                    </span>
                    <p className="mt-0.5 font-semibold tabular-nums text-slate-900">
                      {batch.students?.length || 0}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200/70 bg-slate-50/70 p-2.5">
                    <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">
                      Platform
                    </span>
                    <p className="mt-0.5 font-semibold capitalize text-slate-800">
                      {batch.meetingPlatform || "Zoom"}
                    </p>
                  </div>
                </div>

                {batch.schedule &&
                  (batch.schedule.days?.length > 0 ||
                    batch.schedule.startTime) && (
                    <div className="mt-3 rounded-lg border border-slate-100 bg-slate-50/60 p-3 text-xs">
                      <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">
                        Schedule
                      </span>
                      <p className="mt-0.5 font-medium text-slate-700">
                        {batch.schedule.days?.length > 0
                          ? batch.schedule.days.join(", ")
                          : "Weekly"}
                        {batch.schedule.startTime &&
                          ` • ${batch.schedule.startTime}`}
                        {batch.schedule.endTime && ` – ${batch.schedule.endTime}`}
                      </p>
                    </div>
                  )}
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3.5">
                <PortalButton
                  variant="primary"
                  size="sm"
                  icon={Video}
                  onClick={() =>
                    router.push(`/teacher-profile/classes?batchId=${batch._id}`)
                  }
                  className="w-full"
                >
                  Open live classes
                </PortalButton>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
