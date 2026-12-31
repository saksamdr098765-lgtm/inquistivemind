"use client";

import { User, Mail, Phone, Calendar, Languages, Users, IdCard } from "lucide-react";
import Input from "./Input";
import Select from "./Select";

export default function PersonalInformation({ register, errors, mode = "" }) {
  return (
    <section className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-3.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-yellow-200/80 bg-yellow-50 text-yellow-700">
          <IdCard className="h-4 w-4" />
        </div>
        <div>
          <h2 className="text-sm sm:text-[15px] font-semibold text-slate-900">
            Personal Information
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Keep your contact and personal details accurate.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          icon={<User className="h-4 w-4" />}
          label="Full Name"
          placeholder="Enter your full name"
          error={errors.fullName}
          {...register("fullName")}
        />

        <Input
          icon={<Mail className="h-4 w-4" />}
          label="Email Address"
          placeholder="Email"
          disabled
          error={errors.email}
          {...register("email")}
        />

        <Input
          icon={<Phone className="h-4 w-4" />}
          label="Phone Number"
          placeholder="Enter phone number"
          error={errors.phone}
          {...register("phone")}
        />

        {mode !== "user" && (
          <>
            <Input
              icon={<Calendar className="h-4 w-4" />}
              type="date"
              label="Date of Birth"
              error={errors.dateOfBirth}
              {...register("dateOfBirth")}
            />

            <Select
              icon={<Users className="h-4 w-4" />}
              label="Gender"
              error={errors.gender}
              {...register("gender")}
              options={[
                { value: "male", label: "Male" },
                { value: "female", label: "Female" },
                { value: "other", label: "Other" },
              ]}
            />

            <Select
              icon={<Languages className="h-4 w-4" />}
              label="Language Level"
              error={errors.languageLevel}
              {...register("languageLevel")}
              options={[
                { value: "Beginner", label: "Beginner" },
                { value: "Elementary", label: "Elementary" },
                { value: "Intermediate", label: "Intermediate" },
                { value: "Upper Intermediate", label: "Upper Intermediate" },
                { value: "Advanced", label: "Advanced" },
              ]}
            />
          </>
        )}
      </div>
    </section>
  );
}
