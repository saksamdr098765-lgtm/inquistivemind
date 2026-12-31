"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, FileText, Save, Eye, Tag } from "lucide-react";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalTextArea from "@/app/Components/portal-ui/PortalTextArea";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";
import { useCreateNotesMutation } from "@/app/mutations/notesMutation";
import { createNoteSchema } from "@/schemas/createNoteSchema";

export default function AddNoteForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const batchId = searchParams.get("batchId");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createNoteSchema),
    mode: "onBlur",
    defaultValues: {
      title: "",
      description: "",
      type: "pdf",
      visibility: "public",
    },
  });

  const createNoteMutation = useCreateNotesMutation(reset);

  const onSubmit = async (data) => {
    if (!batchId) return;
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("description", data.description || "");
    formData.append("type", data.type);
    formData.append("visibility", data.visibility);

    if (data.file?.[0]) {
      formData.append("file", data.file[0]);
    }

    await createNoteMutation.mutateAsync({
      id: batchId,
      data: formData,
    });
  };

  if (!batchId) {
    return (
      <div className="mx-auto max-w-4xl space-y-5">
        <PortalPageHeader
          title="Upload Class Notes"
          description="Attach PDF study materials to a specific batch."
        />
        <PortalCard>
          <PortalEmptyState
            icon={FileText}
            title="No batch selected"
            description="Open a batch from Courses and click Add note to upload materials to that batch."
            actionText="Go to courses"
            onAction={() => router.push("/admin-panel/courses")}
          />
        </PortalCard>
      </div>
    );
  }

  const isPending = isSubmitting || createNoteMutation.isPending;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto max-w-4xl space-y-5 pb-10"
    >
      <PortalPageHeader
        title="Upload Class Notes"
        description="Attach PDF documents, worksheets, or lesson summaries to this batch."
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Courses", href: "/admin-panel/courses" },
          { label: "Upload Note" },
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

      <PortalCard header="Note details">
        <div className="space-y-4">
          <PortalInput
            label="Note title"
            placeholder="e.g. Chapter 1 Grammar Notes"
            icon={FileText}
            {...register("title", { required: "Title is required" })}
            error={errors.title?.message}
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <PortalSelect
              label="Note type"
              icon={Tag}
              {...register("type")}
              error={errors.type?.message}
              options={[{ label: "PDF", value: "pdf" }]}
            />

            <PortalSelect
              label="Visibility"
              icon={Eye}
              {...register("visibility")}
              error={errors.visibility?.message}
              options={[
                { label: "Public", value: "public" },
                { label: "Private", value: "private" },
              ]}
            />
          </div>

          <PortalTextArea
            label="Description"
            placeholder="Optional summary or instructions..."
            rows={3}
            {...register("description")}
            error={errors.description?.message}
          />
        </div>
      </PortalCard>

      <PortalCard header="Attachment">
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50/60 p-4">
          <PortalInput
            type="file"
            label="Upload note file"
            helperText="Supported format: PDF"
            className="file:mr-3 file:rounded-md file:border-0 file:bg-white file:px-3 file:py-1 file:text-xs file:font-medium file:text-slate-700 hover:file:bg-slate-100"
            {...register("file")}
            error={errors.file?.message}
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
          {isPending ? "Uploading..." : "Add note"}
        </PortalButton>
      </div>
    </form>
  );
}
