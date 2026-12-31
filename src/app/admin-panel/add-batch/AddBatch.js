"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  BookOpen,
  Users,
  Calendar,
  Layers,
  Save,
} from "lucide-react";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalTextArea from "@/app/Components/portal-ui/PortalTextArea";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import { createBatchSchema } from "@/schemas/createBatchSchema";
import { useCreateBatchMutation } from "@/app/mutations/BatchMutation";
import { useAdminGetAllCourses } from "@/Hooks/useAdminGetCourses";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function AddBatchForm({ courses = [] }) {
  const router = useRouter();
  const { data: fetchedCourses } = useAdminGetAllCourses();
  const availableCourses = courses?.length ? courses : fetchedCourses || [];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createBatchSchema),
    mode: "onBlur",
    defaultValues: {
      course: "",
      name: "",
      description: "",
      startDate: "",
      endDate: "",
      maxStudents: 50,
      meetingPlatform: "zoom",
      enrollmentOpen: true,
      status: "upcoming",
      schedule: {
        days: [],
        startTime: "",
        endTime: "",
      },
    },
  });

  const createBatchMutation = useCreateBatchMutation(reset);

  const onSubmit = async (data) => {
    await createBatchMutation.mutateAsync({ id: data.course, data });
    reset();
  };

  const isPending = isSubmitting || createBatchMutation.isPending;

  return (
    <form
      onSubmit={handleSubmit(onSubmit, (error) => console.log(error))}
      className="mx-auto max-w-4xl space-y-5 pb-10"
    >
      <PortalPageHeader
        title="Create New Batch"
        description="Assign a course, configure schedule days and timings, capacity, and meeting platform."
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Courses", href: "/admin-panel/courses" },
          { label: "New Batch" },
        ]}
        actions={
          <PortalButton
            type="button"
            variant="outline"
            size="sm"
            icon={ArrowLeft}
            onClick={() => router.push("/admin-panel/courses")}
          >
            Back to courses
          </PortalButton>
        }
      />

      <PortalCard header="Basic information">
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <PortalSelect
              label="Course"
              icon={BookOpen}
              {...register("course")}
              error={errors.course?.message}
            >
              <option value="">Select a course</option>
              {availableCourses.map((course) => (
                <option key={course._id} value={course._id}>
                  {course.title}
                </option>
              ))}
            </PortalSelect>

            <PortalInput
              label="Batch name"
              placeholder="e.g. Morning French A1 Batch"
              icon={Users}
              {...register("name")}
              error={errors.name?.message}
            />
          </div>

          <PortalTextArea
            label="Batch description"
            placeholder="Brief batch overview, focus areas, or notes..."
            {...register("description")}
            error={errors.description?.message}
            rows={3}
          />
        </div>
      </PortalCard>

      <PortalCard header="Schedule">
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <PortalInput
              type="date"
              label="Start date"
              icon={Calendar}
              {...register("startDate")}
              error={errors.startDate?.message}
            />
            <PortalInput
              type="date"
              label="End date"
              icon={Calendar}
              {...register("endDate")}
              error={errors.endDate?.message}
            />
            <PortalInput
              type="time"
              label="Start time"
              {...register("schedule.startTime")}
              error={errors.schedule?.startTime?.message}
            />
            <PortalInput
              type="time"
              label="End time"
              {...register("schedule.endTime")}
              error={errors.schedule?.endTime?.message}
            />
          </div>

          <div>
            <p className="mb-2 text-xs font-medium text-slate-700">Class days</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {DAYS.map((day) => (
                <label
                  key={day}
                  className="flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  <input
                    type="checkbox"
                    value={day}
                    {...register("schedule.days")}
                    className="h-4 w-4 shrink-0 rounded accent-yellow-500"
                  />
                  <span className="truncate">{day}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </PortalCard>

      <PortalCard header="Batch settings">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <PortalInput
            type="number"
            label="Maximum students"
            placeholder="50"
            icon={Users}
            {...register("maxStudents")}
            error={errors.maxStudents?.message}
          />

          <PortalSelect
            label="Status"
            icon={Layers}
            {...register("status")}
            error={errors.status?.message}
            options={[
              { label: "Upcoming", value: "upcoming" },
              { label: "Active", value: "active" },
              { label: "Completed", value: "completed" },
              { label: "Cancelled", value: "cancelled" },
            ]}
          />

          <PortalSelect
            label="Meeting platform"
            {...register("meetingPlatform")}
            error={errors.meetingPlatform?.message}
            options={[
              { label: "Zoom", value: "zoom" },
              { label: "Google Meet", value: "google-meet" },
              { label: "Home Tutoring / In-Person", value: "offline" },
              { label: "Other", value: "other" },
            ]}
          />

          <PortalSelect
            label="Enrollment open"
            {...register("enrollmentOpen", {
              setValueAs: (value) => value === "true",
            })}
            options={[
              { label: "Yes", value: "true" },
              { label: "No", value: "false" },
            ]}
          />
        </div>
      </PortalCard>

      <div className="flex flex-col-reverse items-stretch justify-end gap-2.5 sm:flex-row sm:items-center">
        <PortalButton
          type="button"
          variant="outline"
          onClick={() => router.push("/admin-panel/courses")}
        >
          Cancel
        </PortalButton>
        <PortalButton
          type="submit"
          icon={Save}
          isLoading={isPending}
          disabled={isPending}
        >
          {isPending ? "Creating..." : "Create batch"}
        </PortalButton>
      </div>
    </form>
  );
}
