"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, Layers, Users, CheckCircle2 } from "lucide-react";

import { useGetStudentBatches } from "@/Hooks/useGetStudentBatches";
import { formatISTDateTime } from "@/Utils/formatDate";
import BatchesSkeleton from "@/app/Skeletons/BatchSkeleton";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalStatCard from "@/app/Components/portal-ui/PortalStatCard";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";

export default function Batches() {
  const { data: batches, isLoading } = useGetStudentBatches();
  const router = useRouter();

  if (isLoading) return <BatchesSkeleton />;

  const safeBatches = batches || [];
  const activeCount = safeBatches.filter((b) => b.status === "active").length;

  return (
    <div className="space-y-5">
      <PortalPageHeader
        title="My Batches"
        description="View your enrolled batches, class schedules, and enter your batch room for notes and live links."
        breadcrumbs={[
          { label: "Dashboard", href: "/student-profile/dashboard" },
          { label: "My Batches" },
        ]}
      />

      <div className="grid grid-cols-2 gap-3 sm:max-w-md">
        <PortalStatCard
          title="Total batches"
          value={safeBatches.length}
          icon={<Layers className="h-4 w-4" />}
          colorScheme="yellow"
        />
        <PortalStatCard
          title="Active"
          value={activeCount}
          icon={<CheckCircle2 className="h-4 w-4" />}
          colorScheme="emerald"
        />
      </div>

      {safeBatches.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {safeBatches.map((batch) => (
            <div
              key={batch._id}
              className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all hover:border-slate-300"
            >
              <div>
                <div className="flex items-start justify-between gap-2.5">
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[15px] font-semibold text-slate-900">
                      {batch.name}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-slate-500">
                      {batch.course?.title || "Language course"}
                    </p>
                  </div>
                  <PortalBadge variant={batch.status} size="sm">
                    {batch.status}
                  </PortalBadge>
                </div>

                <p className="mt-3 line-clamp-2 min-h-[32px] text-xs leading-relaxed text-slate-500">
                  {batch.description || "Assigned batch classroom."}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-lg border border-slate-200/70 bg-slate-50/70 p-2.5">
                    <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                      Class size
                    </p>
                    <p className="mt-0.5 font-semibold tabular-nums text-slate-900">
                      {batch.students?.length || 0} / {batch.maxStudents}
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-200/70 bg-slate-50/70 p-2.5">
                    <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                      Trainers
                    </p>
                    <p className="mt-0.5 font-semibold tabular-nums text-slate-800">
                      {batch.trainers?.length || 0}
                    </p>
                  </div>
                </div>

                <div className="mt-3 space-y-1.5 rounded-lg border border-slate-100 bg-slate-50/60 p-3 text-xs">
                  <div className="flex items-center justify-between gap-2 text-slate-500">
                    <span className="shrink-0">Start date</span>
                    <span className="font-medium text-slate-800">
                      {batch.startDate
                        ? formatISTDateTime(batch.startDate).split(",")[0]
                        : "TBD"}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2 text-slate-500">
                    <span className="shrink-0">Days</span>
                    <span className="text-right font-medium text-slate-800">
                      {batch?.schedule?.days?.length
                        ? batch.schedule.days.join(", ")
                        : "TBD"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-slate-500">
                    <span className="shrink-0">Platform</span>
                    <span className="font-medium capitalize text-slate-800">
                      {batch.meetingPlatform || "Online"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3.5">
                <PortalButton
                  className="w-full"
                  size="sm"
                  icon={ArrowRight}
                  iconPosition="right"
                  onClick={() =>
                    router.push(`/student-profile/classes?batchId=${batch._id}`)
                  }
                >
                  Enter batch room
                </PortalButton>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <PortalCard>
          <PortalEmptyState
            icon={Users}
            title="No batches assigned yet"
            description="Your assigned learning batches will appear here once an administrator adds you."
          />
        </PortalCard>
      )}
    </div>
  );
}
