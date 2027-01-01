"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Video, Calendar, Save, Type } from "lucide-react";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalTextArea from "@/app/Components/portal-ui/PortalTextArea";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import { createClassLinkSchema } from "@/schemas/classLinkSchema";
import { useAddClassLinkMutation } from "@/app/mutations/classLinkMutation";
import { zonedLocalToUtcIso } from "@/Utils/formatSessionDate";

export default function AddForm({ batchId }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createClassLinkSchema),
    mode: "onBlur",
    defaultValues: {
      title: "",
      meetingLink: "",
      meetingDate: "",
      description: "",
      durationMinutes: 60,
      status: "scheduled",
      platform: "zoom",
      attendanceEnabled: "false",
    },
  });

  const createClassLinkMutation = useAddClassLinkMutation(reset);

  const onSubmit = async (data) => {
    const payload = {
      ...data,
      meetingDate:
        zonedLocalToUtcIso(data.meetingDate, "Asia/Kolkata") || data.meetingDate,
      attendanceEnabled: data.attendanceEnabled === "true",
    };

    await createClassLinkMutation.mutateAsync({
      id: batchId,
      data: payload,
    });
    reset();
  };

  const isPending = isSubmitting || createClassLinkMutation.isPending;

  return (
    <form
      onSubmit={handleSubmit(onSubmit, (err) => console.log(err))}
      className="mx-auto max-w-4xl space-y-5 pb-10"
    >
      <PortalPageHeader
        title="Schedule Live Class"
        description="Post a meeting link, schedule date and duration, and share agenda notes with students."
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Courses", href: "/admin-panel/courses" },
          { label: "New Class Link" },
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

      <PortalCard header="Class information">
        <PortalInput
          label="Class title"
          placeholder="e.g. DELF A1 Speaking Session"
          icon={Type}
          {...register("title")}
          error={errors.title?.message}
        />
      </PortalCard>

      <PortalCard header="Meeting details">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <PortalInput
            type="datetime-local"
            label="Meeting date & time (IST)"
            icon={Calendar}
            {...register("meetingDate")}
            error={errors.meetingDate?.message}
          />
          <PortalInput
            label="Meeting link"
            placeholder="https://zoom.us/j/123456"
            icon={Video}
            {...register("meetingLink")}
            error={errors.meetingLink?.message}
          />
          <PortalInput
            type="number"
            label="Duration (minutes)"
            placeholder="60"
            {...register("durationMinutes", { valueAsNumber: true })}
            error={errors.durationMinutes?.message}
          />
          <PortalSelect
            label="Platform"
            {...register("platform")}
            error={errors.platform?.message}
            options={[
              { label: "Zoom", value: "zoom" },
              { label: "Google Meet", value: "google-meet" },
              { label: "Microsoft Teams", value: "teams" },
              { label: "Custom", value: "custom" },
            ]}
          />
        </div>
      </PortalCard>

      <PortalCard header="Settings & agenda">
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <PortalSelect
              label="Status"
              {...register("status")}
              error={errors.status?.message}
              options={[
                { label: "Scheduled", value: "scheduled" },
                { label: "Live", value: "live" },
                { label: "Completed", value: "completed" },
                { label: "Cancelled", value: "cancelled" },
              ]}
            />
            <PortalSelect
              label="Attendance tracking"
              {...register("attendanceEnabled")}
              error={errors.attendanceEnabled?.message}
              options={[
                { label: "Enabled", value: "true" },
                { label: "Disabled", value: "false" },
              ]}
            />
          </div>

          <PortalTextArea
            label="Additional information"
            placeholder="Class agenda, prep notes, or instructions..."
            rows={4}
            {...register("description")}
            error={errors.description?.message}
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
          {isPending ? "Creating..." : "Create class link"}
        </PortalButton>
      </div>
    </form>
  );
}
