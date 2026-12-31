"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Plus,
  Users,
  Layers,
  Pencil,
  Trash2,
  Eye,
  GraduationCap,
} from "lucide-react";

import { useAdminGetAllCourses } from "@/Hooks/useAdminGetCourses";
import capitalizeFirstLetter from "@/Utils/captilizeFirstLetter";
import { useAdminGetStats } from "@/Hooks/useAdminGetStats";
import { useDeleteCourseMutation } from "@/app/mutations/coursesMutations";

import CoursesSkeleton from "@/app/Skeletons/CourseSkeleton";
import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalStatCard from "@/app/Components/portal-ui/PortalStatCard";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";
import DeleteConfirmModal from "@/app/Components/portal-ui/DeleteConfirmModal";

export default function Courses() {
  const router = useRouter();
  const { data: courses, isLoading: courseLoading } = useAdminGetAllCourses();
  const { data: stats, isLoading: statsLoading } = useAdminGetStats();
  const deleteCourse = useDeleteCourseMutation();
  const [deletingCourse, setDeletingCourse] = useState(null);

  const confirmDelete = () => {
    if (!deletingCourse?._id) return;
    deleteCourse.mutate(deletingCourse._id, {
      onSettled: () => setDeletingCourse(null),
    });
  };

  if (courseLoading || statsLoading) return <CoursesSkeleton />;

  return (
    <div className="space-y-5">
      <PortalPageHeader
        title="Courses"
        description="Manage curriculum modules, pricing, enrollment availability, and associated batches."
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Courses" },
        ]}
        meta={
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
            {courses?.length || 0}
          </span>
        }
        actions={
          <PortalButton
            variant="primary"
            size="sm"
            icon={Plus}
            onClick={() => router.push("/admin-panel/add-course")}
          >
            Add course
          </PortalButton>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <PortalStatCard
          title="Total courses"
          value={stats?.totalCourses}
          icon={<BookOpen className="h-4 w-4" />}
          colorScheme="yellow"
        />
        <PortalStatCard
          title="Students"
          value={stats?.totalStudents}
          icon={<Users className="h-4 w-4" />}
          colorScheme="emerald"
        />
        <PortalStatCard
          title="Teachers"
          value={stats?.totalTeachers}
          icon={<GraduationCap className="h-4 w-4" />}
          colorScheme="blue"
        />
        <PortalStatCard
          title="Batches"
          value={stats?.totalBatches}
          icon={<Layers className="h-4 w-4" />}
          colorScheme="slate"
        />
      </div>

      {courses && courses.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <div
              key={course._id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-150 hover:border-slate-300 hover:shadow-[0_4px_12px_rgba(15,23,42,0.06)]"
            >
              <div>
                <div className="relative h-40 overflow-hidden border-b border-slate-100 bg-slate-100">
                  {course?.thumbnail?.url ? (
                    <img
                      src={course.thumbnail.url}
                      alt={course.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-yellow-50/70">
                      <BookOpen className="h-10 w-10 text-yellow-600/70" />
                    </div>
                  )}

                  <span className="absolute left-3 top-3 rounded-md border border-slate-200/80 bg-white/95 px-2 py-0.5 text-[11px] font-medium text-slate-700 backdrop-blur-xs">
                    {course?.category || "Course"}
                  </span>

                  <div className="absolute right-3 top-3">
                    <PortalBadge
                      variant={course?.enrollmentOpen ? "active" : "blocked"}
                      size="sm"
                    >
                      {course?.enrollmentOpen ? "Open" : "Closed"}
                    </PortalBadge>
                  </div>
                </div>

                <div className="space-y-3.5 p-4">
                  <div className="space-y-1">
                    <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-slate-900">
                      {capitalizeFirstLetter(course?.title)}
                    </h3>
                    <p className="line-clamp-2 min-h-[32px] text-xs leading-relaxed text-slate-500">
                      {course?.shortDescription || "No description provided."}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-lg border border-slate-200/70 bg-slate-50/70 p-2.5">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                        Price
                      </p>
                      <p className="mt-0.5 text-sm font-semibold tabular-nums text-slate-900">
                        ₹{course?.price ?? 0}
                      </p>
                    </div>

                    <div className="rounded-lg border border-slate-200/70 bg-slate-50/70 p-2.5">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                        Duration
                      </p>
                      <p className="mt-0.5 text-sm font-semibold tabular-nums text-slate-800">
                        {course?.durationInMonths} mo
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5 border-t border-slate-100 pt-3 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">Level</span>
                      <span className="font-medium capitalize text-slate-700">
                        {course?.level || "—"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">Language</span>
                      <span className="font-medium text-slate-700">
                        {course?.language || "—"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">Status</span>
                      <PortalBadge variant={course?.status} size="sm">
                        {course?.status}
                      </PortalBadge>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 border-t border-slate-100 bg-slate-50/60 p-3">
                <button
                  type="button"
                  onClick={() =>
                    router.push(`/admin-panel/batches/${course?.slug}`)
                  }
                  className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5 text-slate-400" />
                  Batches
                </button>

                <button
                  type="button"
                  onClick={() =>
                    router.push(
                      `/admin-panel/courses/edit-course?courseId=${course?._id}`
                    )
                  }
                  className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-yellow-500/40 bg-yellow-400 px-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-yellow-300 cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => setDeletingCourse(course)}
                  aria-label={`Delete course ${course?.title}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200/80 bg-white">
          <PortalEmptyState
            icon={BookOpen}
            title="No courses created yet"
            description="Create your first course to organize batches, live classes, and notes."
            actionText="Add course"
            onAction={() => router.push("/admin-panel/add-course")}
          />
        </div>
      )}

      <DeleteConfirmModal
        isOpen={Boolean(deletingCourse)}
        onClose={() => setDeletingCourse(null)}
        onConfirm={confirmDelete}
        title="Delete Course"
        message={`Are you sure you want to delete "${capitalizeFirstLetter(
          deletingCourse?.title || ""
        )}"? Associated batches and materials may be affected.`}
        confirmText="Delete Course"
        isDeleting={deleteCourse.isPending}
      />
    </div>
  );
}
