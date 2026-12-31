"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  Save,
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Award,
  Laptop,
  BookOpen,
  Check,
  Sunrise,
  Sun,
  CloudSun,
  Coffee,
  Sunset,
  Moon,
} from "lucide-react";

import ProfileSidebar from "@/app/student-profile/components/profile/ProfileSidebar";
import { profileSchema } from "@/schemas/profileSchema";
import { useProfileImageMutation } from "@/app/mutations/userMutation";
import { useTeacherProfileUpdateMutation } from "@/app/mutations/teacherMutations";
import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalTextArea from "@/app/Components/portal-ui/PortalTextArea";
import PortalButton from "@/app/Components/portal-ui/PortalButton";

const DAY_OPTIONS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const TIME_SLOT_OPTIONS = [
  { slot: "6:00 AM - 9:00 AM", title: "Early morning", icon: Sunrise },
  { slot: "9:00 AM - 12:00 PM", title: "Morning", icon: Sun },
  { slot: "12:00 PM - 3:00 PM", title: "Afternoon", icon: CloudSun },
  { slot: "3:00 PM - 6:00 PM", title: "Late afternoon", icon: Coffee },
  { slot: "6:00 PM - 9:00 PM", title: "Evening", icon: Sunset },
  { slot: "9:00 PM - 11:00 PM", title: "Night", icon: Moon },
];

const SUBJECT_OPTIONS = [
  { value: "French", label: "French Language (DELF / TEF Canada)" },
  { value: "English", label: "English Speaking & Communication / IELTS" },
  { value: "German", label: "German Language (Goethe A1-B2)" },
  { value: "Spanish", label: "Spanish Language (DELE / SIELE)" },
  { value: "Italian", label: "Italian Language" },
  { value: "Mathematics", label: "Mathematics (CBSE / ICSE / Board)" },
  { value: "Science", label: "Science (Physics / Chemistry / Biology)" },
  { value: "Academic Coaching", label: "Academic Coaching (CBSE / ICSE)" },
  { value: "Other Subject / Language", label: "Other Subject / Language" },
];

const EXPERIENCE_OPTIONS = [
  { value: "Less than 1 Year", label: "Less than 1 Year" },
  { value: "1 - 3 Years", label: "1 - 3 Years" },
  { value: "3 - 5 Years", label: "3 - 5 Years" },
  { value: "5+ Years", label: "5+ Years" },
];

const STUDENT_LEVEL_OPTIONS = [
  { value: "All Levels", label: "All Levels (All Age Groups)" },
  { value: "Primary School (1-5)", label: "Primary School (Class 1 - 5)" },
  { value: "Middle School (6-8)", label: "Middle School (Class 6 - 8)" },
  { value: "High School (9-10)", label: "High School (Class 9 - 10 / Board Prep)" },
  { value: "Senior Secondary (11-12)", label: "Senior Secondary (Class 11 - 12)" },
  { value: "College Students", label: "College & University Students" },
  { value: "Adult Learners", label: "Adult Learners & Working Professionals" },
  { value: "Beginner", label: "Beginner (A1 / A2)" },
  { value: "Intermediate", label: "Intermediate (B1 / B2)" },
  { value: "Advanced", label: "Advanced (C1 / C2)" },
];

const MODE_OPTIONS = [
  { value: "Online Classes", label: "Online Live Classes" },
  { value: "Home Tutoring (visits student's home)", label: "Home Tutoring (In-Person)" },
  { value: "Hybrid Teaching", label: "Hybrid (Online & In-Person)" },
];

const QUALIFICATION_OPTIONS = [
  { value: "Post Graduate", label: "Post Graduate (Master's Degree)" },
  { value: "Graduate", label: "Graduate (Bachelor's Degree)" },
  { value: "B.Ed", label: "B.Ed (Bachelor of Education)" },
  { value: "IELTS / Language Certified", label: "Language Certified (DELF / TEF / Goethe / IELTS)" },
  { value: "Teaching Certification", label: "Teaching Certification (CTET / State Board)" },
  { value: "Other Professional Qualification", label: "Other Professional Qualification" },
];

function normalizeMode(val) {
  const m = (val || "").toLowerCase();
  if (m.includes("hybrid") || m.includes("both") || m.includes("flexible")) {
    return "Hybrid Teaching";
  }
  if (m.includes("home") || m.includes("doorstep") || m.includes("offline")) {
    return "Home Tutoring (visits student's home)";
  }
  return "Online Classes";
}

function normalizeExperience(val) {
  const e = (val || "").toLowerCase();
  if (e.includes("<") || e.includes("less")) return "Less than 1 Year";
  if (e.includes("1-3") || e.includes("1 - 3")) return "1 - 3 Years";
  if (e.includes("3-5") || e.includes("3 - 5")) return "3 - 5 Years";
  if (e.includes("5") || e.includes("8")) return "5+ Years";
  return val || "3 - 5 Years";
}

function normalizeDays(daysArray) {
  if (!Array.isArray(daysArray)) return [];
  const map = {
    mon: "Monday",
    monday: "Monday",
    tue: "Tuesday",
    tuesday: "Tuesday",
    wed: "Wednesday",
    wednesday: "Wednesday",
    thu: "Thursday",
    thursday: "Thursday",
    fri: "Friday",
    friday: "Friday",
    sat: "Saturday",
    saturday: "Saturday",
    sun: "Sunday",
    sunday: "Sunday",
  };
  return Array.from(
    new Set(
      daysArray
        .map((d) => map[(d || "").toLowerCase().trim()] || d)
        .filter((d) => DAY_OPTIONS.includes(d))
    )
  );
}

function normalizeTimeSlots(slotsArray) {
  if (!Array.isArray(slotsArray)) return [];
  const validSlots = TIME_SLOT_OPTIONS.map((o) => o.slot);
  return slotsArray.map((s) => {
    const trimmed = (s || "").trim();
    if (validSlots.includes(trimmed)) return trimmed;
    if (
      trimmed.includes("Morning") ||
      trimmed.includes("8:00 AM") ||
      trimmed.includes("6:00 AM")
    ) {
      return "9:00 AM - 12:00 PM";
    }
    if (trimmed.includes("Afternoon") || trimmed.includes("12:00 PM")) {
      return "12:00 PM - 3:00 PM";
    }
    if (
      trimmed.includes("Evening") ||
      trimmed.includes("4:00 PM") ||
      trimmed.includes("6:00 PM")
    ) {
      return "6:00 PM - 9:00 PM";
    }
    if (trimmed.includes("Late") || trimmed.includes("9:00 PM")) {
      return "9:00 PM - 11:00 PM";
    }
    return trimmed;
  });
}

export default function TeacherProfile({ user, profile }) {
  const profileUpdateMutation = useTeacherProfileUpdateMutation();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(profileSchema),
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      gender: "",
      city: "",
      headline: "",
      subject: "French",
      qualification: "",
      experience: "3 - 5 Years",
      studentLevel: "All Levels",
      mode: "Online Classes",
      bio: "",
      availability: [],
      timeSlot: [],
    },
  });

  const selectedDays = watch("availability") || [];
  const selectedSlots = watch("timeSlot") || [];

  const { mutate: uploadImage, isPending: isUploading } =
    useProfileImageMutation();

  useEffect(() => {
    if (!user) return;
    reset({
      fullName: user.fullName || "",
      email: user.email || "",
      phone: user.phone || "",
      gender: profile?.gender || "",
      city: profile?.city || "",
      headline: profile?.headline || "",
      subject: profile?.subject || "French",
      qualification: profile?.qualification || "",
      experience: normalizeExperience(profile?.experience),
      studentLevel: profile?.studentLevel || "All Levels",
      mode: normalizeMode(profile?.mode),
      bio: profile?.bio || "",
      availability: normalizeDays(profile?.availability),
      timeSlot: normalizeTimeSlots(profile?.timeSlot),
    });
  }, [user, profile, reset]);

  const toggleDay = (day) => {
    const current = [...selectedDays];
    const index = current.indexOf(day);
    if (index > -1) current.splice(index, 1);
    else current.push(day);
    setValue("availability", current, { shouldDirty: true, shouldValidate: true });
  };

  const toggleSlot = (slot) => {
    const current = [...selectedSlots];
    const index = current.indexOf(slot);
    if (index > -1) current.splice(index, 1);
    else current.push(slot);
    setValue("timeSlot", current, { shouldDirty: true, shouldValidate: true });
  };

  const onInvalid = (validationErrors) => {
    const firstKey = Object.keys(validationErrors)[0];
    const msg =
      validationErrors[firstKey]?.message ||
      "Please fill in all required fields accurately before saving.";
    toast.error(msg);
  };

  const onSubmit = async (data) => {
    try {
      const payload = {
        fullName: (data.fullName || "").trim(),
        phone: (data.phone || "").trim(),
        gender: data.gender || "",
        city: (data.city || "").trim(),
        headline: (data.headline || "").trim(),
        subject: data.subject || "French",
        qualification: (data.qualification || "").trim(),
        experience: data.experience || "3 - 5 Years",
        studentLevel: data.studentLevel || "All Levels",
        mode: data.mode || "Online Classes",
        bio: (data.bio || "").trim(),
        availability: Array.isArray(data.availability) ? data.availability : [],
        timeSlot: Array.isArray(data.timeSlot) ? data.timeSlot : [],
      };
      await profileUpdateMutation.mutateAsync(payload);
    } catch (err) {
      console.error("Profile submit error:", err);
    }
  };

  const handleImageUpload = (file, done) => {
    uploadImage(file, {
      onSuccess: () => done(),
    });
  };

  const isPending = isSubmitting || profileUpdateMutation.isPending;

  return (
    <div className="mx-auto max-w-6xl space-y-5 pb-10">
      <PortalPageHeader
        title="My Profile"
        description="Update your personal details, qualifications, teaching preferences, and availability."
        breadcrumbs={[
          { label: "Dashboard", href: "/teacher-profile/dashboard" },
          { label: "My Profile" },
        ]}
      />

      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        className="grid gap-5 lg:grid-cols-[280px_1fr]"
      >
        <div className="lg:sticky lg:top-20 lg:self-start">
          <ProfileSidebar
            user={user}
            profile={profile}
            onImageUpload={handleImageUpload}
            isUploading={isUploading}
          />
        </div>

        <div className="space-y-5 min-w-0">
          <PortalCard
            header="Personal & contact information"
            description="Used for batch updates, scheduling notifications, and student matching."
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <PortalInput
                icon={User}
                label="Full name"
                placeholder="e.g. Rohini Gupta"
                error={errors.fullName?.message}
                {...register("fullName")}
              />
              <PortalInput
                icon={Mail}
                label="Email address"
                placeholder="Email address"
                disabled
                helperText="Email cannot be changed."
                error={errors.email?.message}
                {...register("email")}
              />
              <PortalInput
                icon={Phone}
                label="Phone number"
                placeholder="+91 98552 93752"
                error={errors.phone?.message}
                {...register("phone")}
              />
              <PortalInput
                icon={MapPin}
                label="City / base location"
                placeholder="e.g. Chandigarh, Mohali"
                error={errors.city?.message}
                {...register("city")}
              />
              <PortalSelect
                label="Gender"
                error={errors.gender?.message}
                {...register("gender")}
                options={[
                  { value: "", label: "Select gender" },
                  { value: "male", label: "Male" },
                  { value: "female", label: "Female" },
                  { value: "other", label: "Other" },
                ]}
              />
            </div>
          </PortalCard>

          <PortalCard
            header="Academic & teaching credentials"
            description="Used by administrators to match you with relevant student requirements."
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <PortalSelect
                icon={BookOpen}
                label="Primary subject"
                error={errors.subject?.message}
                {...register("subject")}
                options={SUBJECT_OPTIONS}
              />
              <PortalSelect
                label="Teaching experience"
                error={errors.experience?.message}
                {...register("experience")}
                options={EXPERIENCE_OPTIONS}
              />
              <PortalSelect
                icon={GraduationCap}
                label="Target student level"
                error={errors.studentLevel?.message}
                {...register("studentLevel")}
                options={STUDENT_LEVEL_OPTIONS}
              />
              <PortalSelect
                icon={Award}
                label="Highest qualification"
                error={errors.qualification?.message}
                {...register("qualification")}
                options={QUALIFICATION_OPTIONS}
              />
              <PortalInput
                icon={Award}
                label="Profile headline"
                placeholder="e.g. Certified French Educator | TEF & DELF Prep"
                error={errors.headline?.message}
                containerClassName="sm:col-span-2"
                {...register("headline")}
              />
            </div>
          </PortalCard>

          <PortalCard
            header="Teaching mode & availability"
            description="Select your preferred delivery mode, available days, and time slots."
          >
            <div className="space-y-5">
              <PortalSelect
                icon={Laptop}
                label="Preferred teaching mode"
                error={errors.mode?.message}
                {...register("mode")}
                options={MODE_OPTIONS}
              />

              <div>
                <p className="mb-2 text-xs font-medium text-slate-700">
                  Available teaching days
                </p>
                <div className="flex flex-wrap gap-2">
                  {DAY_OPTIONS.map((day) => {
                    const isSelected = selectedDays.includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => toggleDay(day)}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer ${
                          isSelected
                            ? "border-yellow-500/50 bg-yellow-400 text-slate-950 font-semibold"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {isSelected && <Check className="h-3 w-3" />}
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-medium text-slate-700">
                  Preferred time slots
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {TIME_SLOT_OPTIONS.map(({ slot, title, icon: Icon }) => {
                    const isSelected = selectedSlots.includes(slot);
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => toggleSlot(slot)}
                        className={`flex min-h-[56px] items-center justify-between gap-2 rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                          isSelected
                            ? "border-yellow-500/50 bg-yellow-50 text-slate-950"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                            <Icon
                              className={`h-3.5 w-3.5 shrink-0 ${
                                isSelected ? "text-yellow-700" : "text-slate-400"
                              }`}
                            />
                            <span className="truncate">{title}</span>
                          </div>
                          <span className="mt-0.5 block text-[11px] tabular-nums text-slate-500">
                            {slot}
                          </span>
                        </div>
                        {isSelected && (
                          <Check className="h-4 w-4 shrink-0 text-yellow-700" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <PortalTextArea
                label="Introduction & teaching approach"
                placeholder="Describe your background, teaching methodology, and exam preparation focus..."
                rows={4}
                error={errors.bio?.message}
                {...register("bio")}
              />
            </div>
          </PortalCard>

          <div className="flex justify-end">
            <PortalButton
              type="submit"
              icon={Save}
              isLoading={isPending}
              disabled={isPending}
              className="w-full sm:w-auto"
            >
              {isPending ? "Saving changes..." : "Save profile changes"}
            </PortalButton>
          </div>
        </div>
      </form>
    </div>
  );
}
