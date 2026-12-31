"use client";

import { BookOpen } from "lucide-react";

import { useTeacherCourses } from "@/Hooks/useTeacherCourses";
import CoursesSkeleton from "@/app/Skeletons/CourseSkeleton";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";

export default function TeacherCourses() {
  const { data: courses, isLoading } = useTeacherCourses();

  if (isLoading) return <CoursesSkeleton />;

  const safeCourses = courses || [];

  return (
    <div className="space-y-5">
      <PortalPageHeader
        title="My Courses"
        description="Curriculum courses assigned to your teaching profile."
        breadcrumbs={[
          { label: "Dashboard", href: "/teacher-profile/dashboard" },
          { label: "My Courses" },
        ]}
        meta={
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
            {safeCourses.length}
          </span>
        }
      />

      {safeCourses.length === 0 ? (
        <PortalCard>
          <PortalEmptyState
            icon={BookOpen}
            title="No courses assigned yet"
            description="Once an administrator assigns you to a course or batch, it will appear here."
          />
        </PortalCard>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {safeCourses.map((course) => (
            <div
              key={course._id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all hover:border-slate-300"
            >
              <div>
                <div className="flex h-32 items-center justify-center overflow-hidden border-b border-slate-100 bg-yellow-50/70">
                  {course?.thumbnail?.url ? (
                    <img
                      src={course.thumbnail.url}
                      alt={course.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <BookOpen className="h-9 w-9 text-yellow-600/70" />
                  )}
                </div>

                <div className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[15px] font-semibold leading-snug text-slate-900">
                      {course.title}
                    </h3>
                    {course.level && (
                      <PortalBadge variant="default" size="sm">
                        {course.level}
                      </PortalBadge>
                    )}
                  </div>

                  {course.shortDescription && (
                    <p className="line-clamp-2 text-xs leading-relaxed text-slate-500">
                      {course.shortDescription}
                    </p>
                  )}

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-2.5">
                      <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">
                        Category
                      </span>
                      <span className="mt-0.5 block font-medium capitalize text-slate-800">
                        {course.category || "Language"}
                      </span>
                    </div>
                    <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-2.5">
                      <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">
                        Duration
                      </span>
                      <span className="mt-0.5 block font-medium text-slate-800">
                        {course.durationInMonths
                          ? `${course.durationInMonths} mo`
                          : course.duration || "Flexible"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/50 px-4 py-2.5 text-xs">
                <span className="text-slate-500">Assigned course</span>
                <PortalBadge variant={course.status || "active"} size="sm">
                  {course.status || "active"}
                </PortalBadge>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
