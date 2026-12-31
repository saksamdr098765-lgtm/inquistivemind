"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Users,
  Save,
  Trash2,
  Calendar,
  BookOpen,
  Layers,
  ArrowLeft,
  Plus,
} from "lucide-react";

import { useUpdateBatchMutation } from "@/app/mutations/BatchMutation";
import { useAdminStudent } from "@/Hooks/useAdminStudents";
import { useGetBatchById } from "@/Hooks/useGetBatchById";
import { editBatchSchema } from "@/schemas/EditBatchSchema";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalTextArea from "@/app/Components/portal-ui/PortalTextArea";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function EditBatchPage({ batchId }) {
  const router = useRouter();
  const params = useParams();
  const slug = params?.slug;

  const { data: batch, isLoading: batchLoading } = useGetBatchById(batchId);
  const [trainers, setTrainers] = useState([]);
  const [students, setStudents] = useState([]);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { isSubmitting, errors },
  } = useForm({
    resolver: zodResolver(editBatchSchema),
    mode: "onBlur",
    defaultValues: {
      startDate: "",
      endDate: "",
      status: "upcoming",
      maxStudents: 50,
      description: "",
      meetingPlatform: "zoom",
      enrollmentOpen: true,
      "schedule.days": [],
      "schedule.startTime": "",
      "schedule.endTime": "",
      students: [],
      trainers: [],
    },
  });

  const batchMutation = useUpdateBatchMutation(reset);
  const { data: studentsData, isLoading } = useAdminStudent(
    1,
    "",
    "",
    "",
    "student"
  );
  const { data: trainersData } = useAdminStudent(1, "", "", "", "teacher");

  useEffect(() => {
    if (!batch) return;
    reset({
      startDate: batch?.startDate?.split("T")[0] || "",
      endDate: batch?.endDate?.split("T")[0] || "",
      status: batch?.status || "upcoming",
      maxStudents: batch?.maxStudents || 50,
      description: batch?.description || "",
      meetingPlatform: batch?.meetingPlatform || "zoom",
      enrollmentOpen: batch?.enrollmentOpen ?? true,
      "schedule.days": batch?.schedule?.days || [],
      "schedule.startTime": batch?.schedule?.startTime || "",
      "schedule.endTime": batch?.schedule?.endTime || "",
      students: batch?.students?.map((s) => s._id) || [],
      trainers: batch?.trainers?.map((t) => t._id) || [],
    });
  }, [batch, reset]);

  useEffect(() => {
    if (!studentsData || !trainersData) return;
    setTrainers(trainersData?.users || []);
    setStudents(studentsData?.users || []);
  }, [trainersData, studentsData]);

  const selectedStudentIds = watch("students") || [];
  const selectedTrainerIds = watch("trainers") || [];

  const addStudent = (student) => {
    if (selectedStudentIds.includes(student._id)) return;
    setValue("students", [...selectedStudentIds, student._id]);
  };

  const removeStudent = (studentId) => {
    setValue(
      "students",
      selectedStudentIds.filter((id) => id !== studentId)
    );
  };

  const addTrainer = (trainer) => {
    if (selectedTrainerIds.includes(trainer._id)) return;
    setValue("trainers", [...selectedTrainerIds, trainer._id]);
  };

  const removeTrainer = (trainerId) => {
    setValue(
      "trainers",
      selectedTrainerIds.filter((id) => id !== trainerId)
    );
  };

  const onSubmit = async (data) => {
    await batchMutation.mutateAsync({ id: batch._id, data });
  };

  if (isLoading || batchLoading) {
    return <PortalSkeleton type="profile" />;
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit, (error) => console.log(error))}
      className="mx-auto max-w-5xl space-y-5 pb-10"
    >
      <PortalPageHeader
        title={`Edit ${batch?.name || "Batch"}`}
        description="Update schedule, platform settings, assigned trainers, and enrolled students."
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Courses", href: "/admin-panel/courses" },
          {
            label: "Batches",
            href: slug ? `/admin-panel/batches/${slug}` : "/admin-panel/courses",
          },
          { label: "Edit Batch" },
        ]}
        actions={
          slug ? (
            <PortalButton
              type="button"
              variant="outline"
              size="sm"
              icon={ArrowLeft}
              onClick={() => router.push(`/admin-panel/batches/${slug}`)}
            >
              Back to batches
            </PortalButton>
          ) : null
        }
      />

      <PortalCard header="Batch information">
        <div className="space-y-5">
          <PortalTextArea
            label="Description"
            rows={3}
            placeholder="Batch overview or focus areas..."
            {...register("description")}
            error={errors?.description?.message}
          />

          <div className="space-y-3 border-t border-slate-100 pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Schedule
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <PortalInput
                type="date"
                label="Start date"
                icon={Calendar}
                {...register("startDate")}
                error={errors?.startDate?.message}
              />
              <PortalInput
                type="date"
                label="End date"
                icon={Calendar}
                {...register("endDate")}
                error={errors?.endDate?.message}
              />
              <PortalInput
                label="Start time"
                type="time"
                {...register("schedule.startTime")}
                error={errors?.schedule?.startTime?.message}
              />
              <PortalInput
                label="End time"
                type="time"
                {...register("schedule.endTime")}
                error={errors?.schedule?.endTime?.message}
              />
            </div>

            <div className="pt-1">
              <p className="mb-2 text-xs font-medium text-slate-700">
                Class days
              </p>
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

          <div className="space-y-3 border-t border-slate-100 pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Batch settings
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <PortalInput
                type="number"
                label="Maximum students"
                placeholder="50"
                icon={Users}
                {...register("maxStudents")}
                error={errors?.maxStudents?.message}
              />
              <PortalSelect
                label="Meeting platform"
                icon={BookOpen}
                {...register("meetingPlatform")}
                error={errors?.meetingPlatform?.message}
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
              <PortalSelect
                label="Status"
                icon={Layers}
                {...register("status")}
                error={errors?.status?.message}
                options={[
                  { label: "Upcoming", value: "upcoming" },
                  { label: "Active", value: "active" },
                  { label: "Completed", value: "completed" },
                  { label: "Cancelled", value: "cancelled" },
                ]}
              />
            </div>
          </div>
        </div>
      </PortalCard>

      {/* Trainers */}
      <PortalCard
        header="Assigned trainers"
        description="Add or remove educators teaching this batch."
        action={
          <span className="rounded-full border border-yellow-200 bg-yellow-50 px-2.5 py-0.5 text-xs font-semibold text-yellow-900 tabular-nums">
            {selectedTrainerIds.length} assigned
          </span>
        }
      >
        <div className="space-y-5">
          {trainers.filter((t) => selectedTrainerIds.includes(t._id)).length > 0 ? (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {trainers
                .filter((trainer) => selectedTrainerIds.includes(trainer._id))
                .map((trainer) => (
                  <div
                    key={trainer._id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-yellow-200 bg-yellow-50/40 p-3"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-yellow-300 bg-yellow-100 text-xs font-semibold text-yellow-900">
                        {trainer.fullName?.charAt(0)?.toUpperCase() || "T"}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-900">
                          {trainer.fullName}
                        </p>
                        <p className="text-[11px] text-slate-500">Trainer</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeTrainer(trainer._id)}
                      className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-rose-600 transition-colors hover:border-rose-200 hover:bg-rose-50 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400">No trainers assigned yet.</p>
          )}

          <div className="space-y-2.5 border-t border-slate-100 pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Available trainers
            </h3>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {trainers
                .filter((trainer) => !selectedTrainerIds.includes(trainer._id))
                .map((trainer) => (
                  <button
                    key={trainer._id}
                    type="button"
                    onClick={() => addTrainer(trainer)}
                    className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 text-left transition-colors hover:border-yellow-300 hover:bg-yellow-50/40 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">
                        {trainer.fullName}
                      </p>
                      <p className="text-[11px] text-slate-500">Add to batch</p>
                    </div>
                    <span className="inline-flex h-7 shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700">
                      <Plus className="h-3 w-3" />
                      Add
                    </span>
                  </button>
                ))}
            </div>
          </div>
        </div>
      </PortalCard>

      {/* Students */}
      <PortalCard
        header="Enrolled students"
        description="Add or remove students assigned to this batch."
        action={
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-slate-700 tabular-nums">
            {selectedStudentIds.length} / {batch?.maxStudents || 50}
          </span>
        }
      >
        <div className="space-y-5">
          {students.filter((s) => selectedStudentIds.includes(s._id)).length > 0 ? (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {students
                .filter((student) => selectedStudentIds.includes(student._id))
                .map((student) => (
                  <div
                    key={student._id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50/60 p-3"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-700">
                        {student.fullName?.charAt(0)?.toUpperCase() || "S"}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-900">
                          {student.fullName}
                        </p>
                        <p className="text-[11px] text-slate-500">Student</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeStudent(student._id)}
                      aria-label={`Remove ${student.fullName}`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-rose-600 transition-colors hover:border-rose-200 hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400">No students enrolled yet.</p>
          )}

          <div className="space-y-2.5 border-t border-slate-100 pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Available students
            </h3>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {students
                .filter((student) => !selectedStudentIds.includes(student._id))
                .map((student) => (
                  <button
                    key={student._id}
                    type="button"
                    onClick={() => addStudent(student)}
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white p-3 text-left transition-colors hover:border-yellow-300 hover:bg-yellow-50/40 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">
                        {student.fullName}
                      </p>
                      <p className="text-[11px] text-slate-500">Add to batch</p>
                    </div>
                    <span className="inline-flex h-7 shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 text-xs font-medium text-slate-700">
                      <Plus className="h-3 w-3" />
                      Add
                    </span>
                  </button>
                ))}
            </div>
          </div>
        </div>
      </PortalCard>

      <div className="flex flex-col-reverse items-stretch justify-end gap-2.5 sm:flex-row sm:items-center">
        {slug && (
          <PortalButton
            type="button"
            variant="outline"
            onClick={() => router.push(`/admin-panel/batches/${slug}`)}
          >
            Cancel
          </PortalButton>
        )}
        <PortalButton
          type="submit"
          icon={Save}
          isLoading={isSubmitting || batchMutation.isPending}
          disabled={isSubmitting || batchMutation.isPending}
        >
          {isSubmitting || batchMutation.isPending ? "Saving..." : "Save batch"}
        </PortalButton>
      </div>
    </form>
  );
}
