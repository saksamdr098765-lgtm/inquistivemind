"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  Megaphone,
  BookOpen,
  Users,
  Calendar,
  Save,
  Flag,
} from "lucide-react";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalTextArea from "@/app/Components/portal-ui/PortalTextArea";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import { useAdminGetAllCourses } from "@/Hooks/useAdminGetCourses";
import { useAdminGetAllBatches } from "@/Hooks/useAdminGetBatches";
import { createAnnouncementSchema } from "@/schemas/createAnnouncementSchema";
import { useCreateAnnouncementtMutation } from "@/app/mutations/AnnouncementMutation";

export default function AddAnnouncementForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createAnnouncementSchema),
    mode: "onBlur",
    defaultValues: {
      title: "",
      message: "",
      targetType: "system",
      course: "",
      batch: "",
      priority: "normal",
      publishAt: "",
      expiresAt: "",
      isPinned: false,
      isPublished: true,
    },
  });

  const targetType = watch("targetType");
  const selectedCourse = watch("course");
  const { data: courses } = useAdminGetAllCourses();

  const courseSlug = courses?.find(
    (course) => course._id === selectedCourse
  )?.slug;

  const { data: batches } = useAdminGetAllBatches(courseSlug);
  const createAnnouncementMutation = useCreateAnnouncementtMutation();

  const onSubmit = async (data) => {
    const payload = { ...data };

    if (data.targetType === "system") {
      payload.targetType = "system";
      payload.course = null;
      payload.batch = null;
    } else if (data.batch === "all") {
      payload.targetType = "course";
      payload.batch = null;
    } else {
      payload.targetType = "batch";
    }

    await createAnnouncementMutation.mutateAsync(payload);
  };

  const isPending = isSubmitting || createAnnouncementMutation.isPending;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto max-w-4xl space-y-5 pb-10"
    >
      <PortalPageHeader
        title="Create Announcement"
        description="Publish updates, reminders, or broadcast notices to the academy, a course, or a specific batch."
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Announcements" },
        ]}
        actions={
          <PortalButton
            type="button"
            variant="outline"
            size="sm"
            icon={ArrowLeft}
            onClick={() => router.back()}
          >
            Back
          </PortalButton>
        }
      />

      <PortalCard header="Announcement details">
        <div className="space-y-4">
          <PortalInput
            label="Title"
            placeholder="e.g. Holiday Notice"
            icon={Megaphone}
            {...register("title")}
            error={errors.title?.message}
          />

          <PortalTextArea
            label="Message"
            placeholder="Write the announcement message..."
            rows={5}
            {...register("message")}
            error={errors.message?.message}
          />
        </div>
      </PortalCard>

      <PortalCard header="Target audience">
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <PortalSelect
              label="Target type"
              icon={Users}
              {...register("targetType")}
              error={errors.targetType?.message}
              options={[
                { label: "Entire System", value: "system" },
                { label: "Course / Batch", value: "course-batch" },
              ]}
            />

            <PortalSelect
              label="Priority"
              icon={Flag}
              {...register("priority")}
              error={errors.priority?.message}
              options={[
                { label: "Low", value: "low" },
                { label: "Normal", value: "normal" },
                { label: "High", value: "high" },
                { label: "Urgent", value: "urgent" },
              ]}
            />
          </div>

          {targetType === "course-batch" && (
            <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 md:grid-cols-2">
              <PortalSelect
                label="Course"
                icon={BookOpen}
                {...register("course")}
                error={errors.course?.message}
              >
                <option value="">Select a course</option>
                {(courses || []).map((course) => (
                  <option key={course._id} value={course._id}>
                    {course.title}
                  </option>
                ))}
              </PortalSelect>

              {selectedCourse && (
                <PortalSelect
                  label="Batch"
                  icon={Users}
                  {...register("batch")}
                  error={errors.batch?.message}
                  options={[
                    { label: "All Batches (Entire Course)", value: "all" },
                    ...(batches || []).map((batch) => ({
                      label: batch.name,
                      value: batch._id,
                    })),
                  ]}
                />
              )}
            </div>
          )}
        </div>
      </PortalCard>

      <PortalCard header="Publishing & visibility">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <PortalInput
            type="datetime-local"
            label="Publish at"
            icon={Calendar}
            {...register("publishAt")}
            error={errors.publishAt?.message}
          />
          <PortalInput
            type="datetime-local"
            label="Expires at"
            icon={Calendar}
            {...register("expiresAt")}
            error={errors.expiresAt?.message}
          />
          <PortalSelect
            label="Pinned"
            {...register("isPinned", {
              setValueAs: (value) => value === "true",
            })}
            options={[
              { label: "No", value: "false" },
              { label: "Yes", value: "true" },
            ]}
          />
          <PortalSelect
            label="Published"
            {...register("isPublished", {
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
          onClick={() => router.back()}
        >
          Cancel
        </PortalButton>
        <PortalButton
          type="submit"
          icon={Save}
          isLoading={isPending}
          disabled={isPending}
        >
          {isPending ? "Creating..." : "Create announcement"}
        </PortalButton>
      </div>
    </form>
  );
}
