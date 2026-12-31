"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  BookOpen,
  IndianRupee,
  Clock,
  Layers,
  Save,
} from "lucide-react";

import {
  useCreateCourseMutation,
  useUpdateCourseMutation,
} from "@/app/mutations/coursesMutations";
import {
  createCourseSchema,
  updateCourseSchema,
} from "@/schemas/createCourseSchema";
import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalTextArea from "@/app/Components/portal-ui/PortalTextArea";
import PortalButton from "@/app/Components/portal-ui/PortalButton";

export default function AddCourseForm({ mode, initialData }) {
  const router = useRouter();
  const isEdit = mode === "edit";
  const schema = isEdit ? updateCourseSchema : createCourseSchema;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      title: initialData?.title ?? "",
      shortDescription: initialData?.shortDescription ?? "",
      description: initialData?.description ?? "",
      price: initialData?.price ?? 0,
      durationInMonths: initialData?.durationInMonths ?? "",
      level: initialData?.level ?? "beginner",
      status: initialData?.status ?? "draft",
      category: initialData?.category ?? "",
      language: initialData?.language ?? "English",
      enrollmentOpen: initialData?.enrollmentOpen ?? true,
    },
  });

  useEffect(() => {
    if (isEdit && initialData) {
      reset({
        title: initialData.title,
        shortDescription: initialData.shortDescription,
        description: initialData.description,
        price: initialData.price,
        durationInMonths: initialData.durationInMonths,
        level: initialData.level,
        status: initialData.status,
        category: initialData.category,
        language: initialData.language,
        enrollmentOpen: initialData.enrollmentOpen,
      });
    }
  }, [initialData, isEdit, reset]);

  const updateCourseMutation = useUpdateCourseMutation();
  const createCourseMutation = useCreateCourseMutation(reset);

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("shortDescription", data.shortDescription);
    formData.append("description", data.description);
    formData.append("price", data.price);
    formData.append("durationInMonths", data.durationInMonths);
    formData.append("level", data.level);
    formData.append("status", data.status);
    formData.append("category", data.category);
    formData.append("language", data.language);
    formData.append("enrollmentOpen", data.enrollmentOpen);

    if (data.thumbnail) {
      formData.append("image", data.thumbnail);
    }

    if (isEdit) {
      await updateCourseMutation.mutateAsync({
        id: initialData._id,
        data: formData,
      });
    } else {
      await createCourseMutation.mutateAsync(formData);
    }
  };

  const isPending =
    createCourseMutation.isPending || updateCourseMutation.isPending;

  return (
    <form
      onSubmit={handleSubmit(onSubmit, (error) => console.log(error))}
      className="mx-auto max-w-4xl space-y-5 pb-10"
    >
      <PortalPageHeader
        title={isEdit ? "Edit Course" : "Create New Course"}
        description={
          isEdit
            ? "Update curriculum details, pricing, status, and thumbnail image."
            : "Configure title, descriptions, pricing, level, and thumbnail image."
        }
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Courses", href: "/admin-panel/courses" },
          { label: isEdit ? "Edit Course" : "New Course" },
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
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <PortalInput
            label="Course title"
            placeholder="e.g. Spoken French A1"
            icon={BookOpen}
            {...register("title")}
            error={errors.title?.message}
            containerClassName="md:col-span-2"
          />

          <PortalInput
            label="Category"
            placeholder="e.g. French Language"
            icon={BookOpen}
            {...register("category")}
            error={errors.category?.message}
          />

          <PortalInput
            label="Language"
            placeholder="e.g. French / English"
            {...register("language")}
            error={errors.language?.message}
          />
        </div>
      </PortalCard>

      <PortalCard header="Descriptions">
        <div className="space-y-4">
          <PortalTextArea
            label="Short description"
            placeholder="Brief course summary..."
            rows={2}
            {...register("shortDescription")}
            error={errors.shortDescription?.message}
          />

          <PortalTextArea
            label="Full description"
            placeholder="Detailed course overview, outcomes, and syllabus..."
            rows={5}
            {...register("description")}
            error={errors.description?.message}
          />
        </div>
      </PortalCard>

      <PortalCard header="Pricing & duration">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <PortalInput
            type="number"
            label="Price (₹)"
            placeholder="5000"
            icon={IndianRupee}
            {...register("price")}
            error={errors.price?.message}
          />

          <PortalInput
            type="number"
            label="Duration (months)"
            placeholder="3"
            icon={Clock}
            {...register("durationInMonths")}
            error={errors.durationInMonths?.message}
          />
        </div>
      </PortalCard>

      <PortalCard header="Course settings">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <PortalSelect
            label="Level"
            error={errors.level?.message}
            icon={Layers}
            {...register("level")}
            options={[
              { label: "Beginner", value: "beginner" },
              { label: "Intermediate", value: "intermediate" },
              { label: "Advanced", value: "advanced" },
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
            error={errors.status?.message}
            {...register("status")}
            options={[
              { label: "Draft", value: "draft" },
              { label: "Published", value: "published" },
              { label: "Archived", value: "archived" },
            ]}
          />
        </div>
      </PortalCard>

      <PortalCard header="Thumbnail">
        <div className="space-y-4">
          {isEdit && initialData?.thumbnail?.url && (
            <div className="inline-block overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-1">
              <img
                src={initialData.thumbnail.url}
                alt={initialData.title}
                className="h-40 w-auto max-w-full rounded-md object-contain"
              />
            </div>
          )}

          <PortalInput
            type="file"
            label="Course thumbnail"
            error={errors.thumbnail?.message}
            className="file:mr-3 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-1 file:text-xs file:font-medium file:text-slate-700 hover:file:bg-slate-200"
            {...register("thumbnail")}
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
          {isPending
            ? isEdit
              ? "Updating..."
              : "Creating..."
            : isEdit
            ? "Update course"
            : "Create course"}
        </PortalButton>
      </div>
    </form>
  );
}
