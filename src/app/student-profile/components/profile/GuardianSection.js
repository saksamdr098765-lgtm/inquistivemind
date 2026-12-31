"use client";

import { Users, User, Phone, Mail } from "lucide-react";
import Input from "./Input";
import Select from "./Select";

export default function GuardianSection({ errors, register }) {
  return (
    <section className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-3.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600">
          <Users className="h-4 w-4" />
        </div>
        <div>
          <h2 className="text-sm sm:text-[15px] font-semibold text-slate-900">
            Guardian Information
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Parent or guardian details for official academy communication.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          icon={<User className="h-4 w-4" />}
          label="Father's Name"
          placeholder="Enter father's name"
          error={errors.guardian?.fatherName}
          {...register("guardian.fatherName")}
        />

        <Input
          icon={<User className="h-4 w-4" />}
          label="Mother's Name"
          placeholder="Enter mother's name"
          error={errors.guardian?.motherName}
          {...register("guardian.motherName")}
        />

        <Input
          icon={<Users className="h-4 w-4" />}
          label="Guardian Name"
          placeholder="Enter guardian name"
          error={errors.guardian?.guardianName}
          {...register("guardian.guardianName")}
        />

        <Select
          label="Relationship"
          error={errors.guardian?.relationship}
          {...register("guardian.relationship")}
          options={[
            { value: "Father", label: "Father" },
            { value: "Mother", label: "Mother" },
            { value: "Guardian", label: "Guardian" },
            { value: "Brother", label: "Brother" },
            { value: "Sister", label: "Sister" },
            { value: "Grandparent", label: "Grandparent" },
            { value: "Relative", label: "Relative" },
            { value: "Other", label: "Other" },
          ]}
        />

        <Input
          icon={<Phone className="h-4 w-4" />}
          label="Guardian Phone"
          placeholder="Enter phone number"
          error={errors.guardian?.phone}
          {...register("guardian.phone")}
        />

        <Input
          icon={<Mail className="h-4 w-4" />}
          label="Guardian Email"
          placeholder="Enter email address"
          error={errors.guardian?.email}
          {...register("guardian.email")}
        />
      </div>
    </section>
  );
}
