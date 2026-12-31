"use client";

import { MapPin } from "lucide-react";
import Input from "./Input";

export default function AddressSection({ register, errors }) {
  return (
    <section className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-3.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600">
          <MapPin className="h-4 w-4" />
        </div>
        <div>
          <h2 className="text-sm sm:text-[15px] font-semibold text-slate-900">
            Address Details
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Your residential address for records and communication.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          icon={<MapPin className="h-4 w-4" />}
          label="Street Address"
          placeholder="Enter your street address"
          error={errors.address?.street}
          {...register("address.street")}
          className="sm:col-span-2"
        />

        <Input
          label="City"
          placeholder="Enter city"
          error={errors.address?.city}
          {...register("address.city")}
        />

        <Input
          label="State"
          placeholder="Enter state"
          error={errors.address?.state}
          {...register("address.state")}
        />

        <Input
          label="Country"
          placeholder="Enter country"
          error={errors.address?.country}
          {...register("address.country")}
        />

        <Input
          label="Postal Code"
          placeholder="Enter postal code"
          error={errors.address?.postalCode}
          {...register("address.postalCode")}
        />
      </div>
    </section>
  );
}
