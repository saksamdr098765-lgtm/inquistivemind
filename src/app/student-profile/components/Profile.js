"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Save, RotateCcw } from "lucide-react";

import { profileSchema } from "@/schemas/profileSchema";
import ProfileSidebar from "./profile/ProfileSidebar";
import PersonalInformation from "./profile/PersonalInformation";
import AddressSection from "./profile/AddressSection";
import GuardianSection from "./profile/GuardianSection";
import EmergencySection from "./profile/EmergencySection";

import { useProfileUpdateMutation } from "@/app/mutations/studentMutation";
import { useProfileImageMutation } from "@/app/mutations/userMutation";
import ProfileSkeleton from "@/app/Skeletons/ProfileSkeleton";
import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";

export default function Profile({ user, profile }) {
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
      profileImage: "",
      dateOfBirth: "",
      gender: "",
      languageLevel: "",
      address: {
        street: "",
        city: "",
        state: "",
        country: "",
        postalCode: "",
      },
      guardian: {
        fatherName: "",
        motherName: "",
        guardianName: "",
        relationship: "",
        phone: "",
        email: "",
      },
      emergencyContact: {
        name: "",
        phone: "",
        relation: "",
      },
    },
  });

  const { mutate: uploadImage, isPending: isUploading } =
    useProfileImageMutation();

  const buildValues = (u, p) => ({
    fullName: u.fullName || "",
    email: u.email || "",
    phone: u.phone || "",
    profileImage: u.profileImage || "",
    dateOfBirth: p.dateOfBirth
      ? new Date(p.dateOfBirth).toISOString().split("T")[0]
      : "",
    gender: p.gender || "",
    languageLevel: p.languageLevel || "Beginner",
    address: {
      street: p.address?.street || "",
      city: p.address?.city || "",
      state: p.address?.state || "",
      country: p.address?.country || "",
      postalCode: p.address?.postalCode || "",
    },
    guardian: {
      fatherName: p.guardian?.fatherName || "",
      motherName: p.guardian?.motherName || "",
      guardianName: p.guardian?.guardianName || "",
      relationship: p.guardian?.relationship || "",
      phone: p.guardian?.phone || "",
      email: p.guardian?.email || "",
    },
    emergencyContact: {
      name: p.emergencyContact?.name || "",
      phone: p.emergencyContact?.phone || "",
      relation: p.emergencyContact?.relation || "",
    },
  });

  useEffect(() => {
    if (!user || !profile) return;
    reset(buildValues(user, profile));
  }, [user, profile, reset]);

  const onSubmit = async (data) => {
    if (!isDirty) {
      toast.error("No changes were made to submit.");
      return;
    }
    const updatedData = getDirtyValues(dirtyFields, data);
    await profileUpdateMutation.mutateAsync(updatedData);
  };

  const handleCancel = () => {
    if (!user || !profile) return;
    reset(buildValues(user, profile));
  };

  const handleImageUpload = (file, done) => {
    uploadImage(file, {
      onSuccess: () => done(),
    });
  };

  if (!user || !profile) return <ProfileSkeleton />;

  return (
    <div className="mx-auto max-w-6xl space-y-5 pb-10">
      <PortalPageHeader
        title="My Profile"
        description="Manage your personal information, address, guardian details, and emergency contact."
        breadcrumbs={[
          { label: "Dashboard", href: "/student-profile/dashboard" },
          { label: "My Profile" },
        ]}
        meta={
          <div className="flex items-center gap-1.5">
            <PortalBadge variant={user?.status || "active"} size="sm">
              {user?.status || "active"}
            </PortalBadge>
            <PortalBadge variant="yellow" size="sm">
              {profile?.languageLevel || "Beginner"}
            </PortalBadge>
          </div>
        }
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)]"
      >
        <div className="lg:sticky lg:top-20 lg:self-start">
          <ProfileSidebar
            user={user}
            profile={profile}
            onImageUpload={handleImageUpload}
            isUploading={isUploading}
          />
        </div>

        <div className="min-w-0 space-y-5">
          <PersonalInformation register={register} errors={errors} />
          <AddressSection register={register} errors={errors} />
          <GuardianSection register={register} errors={errors} />
          <EmergencySection
            register={register}
            profileUpdateMutation={profileUpdateMutation}
            errors={errors}
            isSubmitting={isSubmitting}
            handleCancel={handleCancel}
          />

          <div className="flex flex-col-reverse items-stretch justify-end gap-2.5 rounded-xl border border-slate-200/80 bg-white p-4 sm:flex-row sm:items-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <PortalButton
              variant="outline"
              icon={RotateCcw}
              type="button"
              onClick={handleCancel}
              disabled={isSubmitting || !isDirty}
            >
              Reset changes
            </PortalButton>

            <PortalButton
              type="submit"
              icon={Save}
              isLoading={isSubmitting || profileUpdateMutation.isPending}
              disabled={isSubmitting || profileUpdateMutation.isPending}
            >
              Save profile changes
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
