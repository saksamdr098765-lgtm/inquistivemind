"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Lock, Save, LogOut } from "lucide-react";

import {
  useLogoutMutation,
  useUpdatePasswordMutation,
} from "@/app/mutations/AuthenticationMutations";
import { updatePasswordSchema } from "@/schemas/updatePasswordSchema";
import CommingSoon from "@/app/Components/ui/CommingSoon";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalButton from "@/app/Components/portal-ui/PortalButton";

export default function TeacherSettings() {
  const logoutMutation = useLogoutMutation();
  const updatePasswordMutation = useUpdatePasswordMutation();

  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    classAlerts: true,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(updatePasswordSchema),
    mode: "onBlur",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onPasswordSubmit = async (data) => {
    await updatePasswordMutation.mutateAsync({
      currentPassword: data.currentPassword,
      newPassword: data.newPassword,
    });
    reset();
  };

  const handleToggle = (field) => {
    setSettings((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5 pb-10">
      <PortalPageHeader
        title="Settings"
        description="Manage your account security preferences and active session."
        breadcrumbs={[
          { label: "Dashboard", href: "/teacher-profile/dashboard" },
          { label: "Settings" },
        ]}
      />

      <PortalCard
        header="Security & password"
        description="Self-service password updates are currently disabled for teacher accounts. Contact an administrator if you need a reset."
      >
        <form onSubmit={handleSubmit(onPasswordSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <PortalInput
              label="Current password"
              type="password"
              icon={Lock}
              placeholder="Enter current password"
              error={errors.currentPassword?.message}
              {...register("currentPassword")}
            />
            <div className="hidden sm:block" />
            <PortalInput
              label="New password"
              type="password"
              icon={Lock}
              placeholder="Enter new password"
              error={errors.newPassword?.message}
              {...register("newPassword")}
            />
            <PortalInput
              label="Confirm new password"
              type="password"
              icon={Lock}
              placeholder="Confirm new password"
              error={errors.confirmPassword?.message}
              {...register("confirmPassword")}
            />
          </div>

          <div className="pt-1">
            <PortalButton
              type="submit"
              size="sm"
              icon={Save}
              isLoading={isSubmitting || updatePasswordMutation.isPending}
              disabled={true}
              className="w-full sm:w-auto"
            >
              Update password
            </PortalButton>
          </div>
        </form>
      </PortalCard>

      <PortalCard
        header="Notification preferences"
        className="relative overflow-hidden"
      >
        <CommingSoon
          title="Notification preferences"
          message="Automated email, class alert, and SMS reminders are planned for a future update."
        />
        <div className="space-y-2.5 select-none">
          <Switch
            title="Email notifications & batch updates"
            value={settings.emailNotifications}
            onClick={() => handleToggle("emailNotifications")}
          />
          <Switch
            title="Live class start alerts"
            value={settings.classAlerts}
            onClick={() => handleToggle("classAlerts")}
          />
          <Switch
            title="SMS & WhatsApp reminders"
            value={settings.smsNotifications}
            onClick={() => handleToggle("smsNotifications")}
          />
        </div>
      </PortalCard>

      <PortalCard
        header="Session"
        description="Sign out from your current teacher portal session."
      >
        <PortalButton
          variant="dangerOutline"
          size="sm"
          icon={LogOut}
          isLoading={logoutMutation.isPending}
          onClick={() => logoutMutation.mutate()}
          className="w-full sm:w-auto"
        >
          Sign out
        </PortalButton>
      </PortalCard>
    </div>
  );
}

function Switch({ title, value, onClick }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-slate-200/80 bg-slate-50/60 px-3.5 py-3">
      <span className="text-xs font-medium text-slate-800">{title}</span>
      <button
        type="button"
        disabled
        aria-pressed={value}
        onClick={onClick}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          value ? "bg-yellow-400" : "bg-slate-300"
        } opacity-60 cursor-not-allowed`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
            value ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}
