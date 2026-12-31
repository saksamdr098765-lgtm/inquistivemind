"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, GraduationCap } from "lucide-react";
import { toast } from "sonner";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import { useAdminCreateStudentMutation } from "@/app/mutations/AdminMutations";

export default function AddStudentForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    dob: "",
    bloodGroup: "",
    email: "",
    phone: "",
    password: "",
  });

  const createStudentMutation = useAdminCreateStudentMutation(() => {
    router.push("/admin-panel/student");
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.firstName.trim()) {
      toast.error("Please enter the student's first name.");
      return;
    }
    if (!form.email.trim()) {
      toast.error("Please enter the student's email address.");
      return;
    }

    const payload = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      gender: form.gender,
      dateOfBirth: form.dob || undefined,
      password: form.password || undefined,
    };

    await createStudentMutation.mutateAsync(payload);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-4xl space-y-5 pb-10"
    >
      <PortalPageHeader
        title="Add New Student"
        description="Register and immediately approve a new student account in the academy directory."
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Users & Students", href: "/admin-panel/student" },
          { label: "Add Student" },
        ]}
        actions={
          <PortalButton
            type="button"
            variant="outline"
            size="sm"
            icon={ArrowLeft}
            onClick={() => router.push("/admin-panel/student")}
          >
            Back to users
          </PortalButton>
        }
      />

      <PortalCard padding="p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-yellow-200 bg-yellow-50 text-yellow-700">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">
              Direct student registration
            </p>
            <p className="text-xs text-slate-500">
              Accounts created here are automatically verified and approved.
            </p>
          </div>
        </div>
      </PortalCard>

      <PortalCard header="Personal information">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <PortalInput
            label="First name"
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            placeholder="e.g. Aarav"
            required
          />
          <PortalInput
            label="Last name"
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            placeholder="e.g. Sharma"
          />
          <PortalSelect
            label="Gender"
            name="gender"
            value={form.gender}
            onChange={handleChange}
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </PortalSelect>
          <PortalInput
            label="Date of birth"
            type="date"
            name="dob"
            value={form.dob}
            onChange={handleChange}
          />
          <PortalInput
            label="Default password (optional)"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Default: Student@123"
            containerClassName="sm:col-span-2"
          />
        </div>
      </PortalCard>

      <PortalCard header="Contact details">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <PortalInput
            label="Email address"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="student@example.com"
            required
          />
          <PortalInput
            label="Phone number"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98552 93752"
          />
        </div>
      </PortalCard>

      <div className="flex flex-col-reverse items-stretch justify-end gap-2.5 sm:flex-row sm:items-center">
        <PortalButton
          type="button"
          variant="outline"
          onClick={() => router.push("/admin-panel/student")}
        >
          Cancel
        </PortalButton>
        <PortalButton
          icon={Save}
          type="submit"
          isLoading={createStudentMutation.isPending}
          disabled={createStudentMutation.isPending}
        >
          {createStudentMutation.isPending ? "Saving..." : "Save student profile"}
        </PortalButton>
      </div>
    </form>
  );
}
