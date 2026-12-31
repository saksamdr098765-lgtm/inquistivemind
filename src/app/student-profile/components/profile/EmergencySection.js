"use client";

import { ShieldAlert, User, Phone } from "lucide-react";
import Input from "./Input";
import Select from "./Select";

export default function EmergencySection({ errors, register }) {
  return (
    <section className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-3.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600">
          <ShieldAlert className="h-4 w-4" />
        </div>
        <div>
          <h2 className="text-sm sm:text-[15px] font-semibold text-slate-900">
            Emergency Contact
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Who to reach in case of an urgent situation.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          icon={<User className="h-4 w-4" />}
          label="Contact Name"
          placeholder="Enter full name"
          error={errors.emergencyContact?.name}
          {...register("emergencyContact.name")}
        />

        <Input
          icon={<Phone className="h-4 w-4" />}
          label="Phone Number"
          placeholder="Enter phone number"
          error={errors.emergencyContact?.phone}
          {...register("emergencyContact.phone")}
        />

        <Select
          label="Relationship"
          error={errors.emergencyContact?.relation}
          {...register("emergencyContact.relation")}
          options={[
            { value: "Father", label: "Father" },
            { value: "Mother", label: "Mother" },
            { value: "Spouse", label: "Spouse" },
            { value: "Guardian", label: "Guardian" },
            { value: "Sibling", label: "Sibling" },
            { value: "Friend", label: "Friend" },
            { value: "Relative", label: "Relative" },
            { value: "Other", label: "Other" },
          ]}
        />
      </div>
    </section>
  );
}
