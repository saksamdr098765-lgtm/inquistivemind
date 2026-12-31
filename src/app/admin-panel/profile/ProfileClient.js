"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Save } from "lucide-react";

import ProfileSidebar from "@/app/student-profile/components/profile/ProfileSidebar";
import PersonalInformation from "@/app/student-profile/components/profile/PersonalInformation";
import { profileSchema } from "@/schemas/profileSchema";
import useAuthStore from "@/store/authStore";
import { useProfileImageMutation } from "@/app/mutations/userMutation";
import { useProfileUpdateMutation } from "@/app/mutations/studentMutation";
import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalButton from "@/app/Components/portal-ui/PortalButton";

export default function ProfileClient() {
  const user = useAuthStore((state) => state.user);
  const profileUpdateMutation = useProfileUpdateMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty, dirtyFields },
  } = useForm({
    resolver: zodResolver(profileSchema),
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
    },
  });

  const { mutate: uploadImage, isPending: isUploading } =
    useProfileImageMutation();

  useEffect(() => {
    if (!user) return;
    reset({
      fullName: user.fullName || "",
      email: user.email || "",
      phone: user.phone || "",
    });
  }, [user, reset]);

  const onSubmit = async (data) => {
    if (!isDirty) {
      toast.error("Nothing changed");
      return;
    }
    const updatedData = getDirtyValues(dirtyFields, data);
    await profileUpdateMutation.mutateAsync(updatedData);
  };

  const handleImageUpload = (file, done) => {
    uploadImage(file, {
      onSuccess: () => {
        done();
      },
    });
  };

  return (
    <div className="mx-auto max-w-5xl space-y-5 pb-10">
      <PortalPageHeader
        title="My Profile"
        description="Manage your administrator photo and personal contact details."
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "My Profile" },
        ]}
      />

      <form
        onSubmit={handleSubmit(onSubmit, (error) => console.log(error))}
        className="grid gap-5 lg:grid-cols-[280px_1fr]"
      >
        <ProfileSidebar
          user={user}
          onImageUpload={handleImageUpload}
          isUploading={isUploading}
        />

        <div className="space-y-4">
          <PersonalInformation register={register} errors={errors} mode="user" />

          <div className="flex justify-end">
            <PortalButton
              type="submit"
              icon={Save}
              isLoading={isSubmitting || profileUpdateMutation.isPending}
              disabled={isSubmitting || profileUpdateMutation.isPending}
              className="w-full sm:w-auto"
            >
              Save changes
            </PortalButton>
          </div>
        </div>
      </form>
    </div>
  );
}

function getDirtyValues(dirtyFields, allValues) {
  if (dirtyFields === true) {
    return allValues;
  }

  return Object.fromEntries(
    Object.keys(dirtyFields).map((key) => [
      key,
      getDirtyValues(dirtyFields[key], allValues[key]),
    ])
  );
}
