"use client";

import { useRouter } from "next/navigation";
import { BookOpen, ArrowRight } from "lucide-react";

import { useGetStudentBatches } from "@/Hooks/useGetStudentBatches";
import capitalizeFirstLetter from "@/Utils/captilizeFirstLetter";
import CoursesSkeleton from "@/app/Skeletons/CourseSkeleton";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";

export default function Courses() {
  const { data: batches, isLoading } = useGetStudentBatches();
  const router = useRouter();

  if (isLoading) return <CoursesSkeleton />;

  const enrolledItems = (batches || []).filter((item) => item?.course);

  return (
    <div className="space-y-5">
      <PortalPageHeader
        title="My Courses"
        description="Access the courses you are enrolled in and open your assigned batch rooms."
        breadcrumbs={[
          { label: "Dashboard", href: "/student-profile/dashboard" },
          { label: "My Courses" },
        ]}
        meta={
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
            {enrolledItems.length}
          </span>
        }
      />

      {enrolledItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {enrolledItems.map((batch, idx) => {
            const course = batch.course;
            return (
              <div
                key={`${batch._id || idx}-${course?._id || idx}`}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all hover:border-slate-300"
              >
                <div>
                  <div className="relative h-36 overflow-hidden border-b border-slate-100 bg-yellow-50/70">
                    {course?.thumbnail?.url ? (
                      <img
                        src={course.thumbnail.url}
                        alt={course.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <BookOpen className="h-9 w-9 text-yellow-600/70" />
                      </div>
                    )}

                    <span className="absolute left-3 top-3 rounded-md border border-slate-200/80 bg-white/95 px-2 py-0.5 text-[11px] font-medium text-slate-700 backdrop-blur-xs">
                      {course?.category || "Course"}
                    </span>
                  </div>

                  <div className="space-y-3 p-4">
                    <div>
                      <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-slate-900">
                        {capitalizeFirstLetter(course?.title)}
                      </h3>
                      {batch?.name && (
                        <p className="mt-0.5 truncate text-[11px] font-medium text-yellow-800">
                          Batch: {batch.name}
                        </p>
                      )}
                    </div>

                    <p className="line-clamp-2 min-h-[32px] text-xs leading-relaxed text-slate-500">
                      {course?.shortDescription || "Enrolled course curriculum."}
                    </p>

                    <div className="grid grid-cols-2 gap-2.5 text-xs">
                      <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-2.5">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                          Duration
                        </p>
                        <p className="mt-0.5 font-semibold tabular-nums text-slate-800">
                          {course?.durationInMonths
                            ? `${course.durationInMonths} mo`
                            : "Flexible"}
                        </p>
                      </div>

                      <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-2.5">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                          Level
                        </p>
                        <p className="mt-0.5 font-semibold capitalize text-slate-800">
                          {course?.level || "All levels"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 bg-slate-50/50 p-3">
                  <PortalButton
                    className="w-full"
                    size="sm"
                    icon={ArrowRight}
                    iconPosition="right"
                    onClick={() =>
                      router.push(
                        batch?._id
                          ? `/student-profile/classes?batchId=${batch._id}`
                          : "/student-profile/batches"
                      )
                    }
                  >
                    Open batch room
                  </PortalButton>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <PortalCard>
          <PortalEmptyState
            icon={BookOpen}
            title="No enrolled courses yet"
            description="Once you are enrolled in a course batch, it will appear here."
            actionText="Browse courses"
            onAction={() => router.push("/courses")}
          />
        </PortalCard>
      )}
    </div>
  );
}
