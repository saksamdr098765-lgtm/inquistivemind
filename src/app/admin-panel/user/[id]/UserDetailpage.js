"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Shield,
  CheckCircle2,
  Ban,
  Save,
  X,
  MapPin,
  GraduationCap,
  BookOpen,
  Laptop,
  Calendar,
  Clock,
  RotateCcw,
  Globe,
  EyeOff,
  SlidersHorizontal,
  ShieldCheck,
  Check,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { profileSchema } from "@/schemas/profileSchema";
import { useAdminUserById } from "@/Hooks/useUserByIdAdmin";
import { useAdminTeacherById } from "@/Hooks/useAdminGetTeacher";
import capitalizeFirstLetter from "@/Utils/captilizeFirstLetter";
import {
  useAdminApproveUser,
  useAdminBlockUser,
  useAdminRejectUser,
  useAdminTeacherUpdateMutation,
  useAdminUnblockUser,
  useAdminUserUpdateMutation,
  useAdminPublishTeacherMutation,
  useAdminUnpublishTeacherMutation,
  useAdminUpdateTeacherPublicSettingsMutation,
} from "@/app/mutations/AdminMutations";

import Modal from "@/app/Components/ui/Modals";
import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalTextArea from "@/app/Components/portal-ui/PortalTextArea";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";

const tutorSubjectOptions = [
  "English",
  "French",
  "Mathematics",
  "Science",
  "German",
  "Spanish",
  "Physics",
  "Chemistry",
  "Biology",
  "Social Studies",
  "Hindi",
  "Other Subject",
];

const experienceOptions = [
  "Less than 1 Year",
  "1 - 3 Years",
  "3 - 5 Years",
  "5+ Years",
];

const studentLevelOptions = [
  "Primary School (1-5)",
  "Middle School (6-8)",
  "High School (9-10)",
  "Senior Secondary (11-12)",
  "College Students",
  "Adult Learners",
];

const teachingModeOptions = [
  "Online Classes",
  "Home Tutoring",
  "Hybrid Teaching",
];

const qualificationOptions = [
  "Graduate",
  "Post Graduate",
  "B.Ed",
  "Teaching Certification",
  "IELTS / Language Certified",
  "Other Professional Qualification",
];

const tutorAvailabilityOptions = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];

const tutorTimeSlots = [
  "6:00 AM - 9:00 AM",
  "9:00 AM - 12:00 PM",
  "12:00 PM - 3:00 PM",
  "3:00 PM - 6:00 PM",
  "6:00 PM - 9:00 PM",
  "9:00 PM - 11:00 PM",
];

const readableFieldLabels = {
  fullName: "Full Name",
  city: "City & Service Area",
  subject: "Subject Specialization",
  experience: "Teaching Experience",
  qualification: "Academic Qualifications",
  studentLevel: "Target Student Levels",
  mode: "Teaching Modes",
  bio: "Teacher Bio / Intro",
  availability: "Available Days",
  timeSlot: "Preferred Time Slots",
  profileImage: "Profile Photo",
  headline: "Tagline / Headline",
  hourlyRate: "Hourly Rates",
  rating: "Student Rating & Reviews",
};

export default function UserDetailsPage({ id }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const updateMutation = useAdminUserUpdateMutation(id);
  const teacherUpdate = useAdminTeacherUpdateMutation(id);
  const approveUserMutation = useAdminApproveUser(id);
  const rejectUserMutation = useAdminRejectUser(id);
  const blockUserMutation = useAdminBlockUser(id, setOpen);
  const unblockUserMutation = useAdminUnblockUser(id);
  const publishTeacherMutation = useAdminPublishTeacherMutation(id);
  const unpublishTeacherMutation = useAdminUnpublishTeacherMutation(id);
  const publicSettingsMutation = useAdminUpdateTeacherPublicSettingsMutation(id);
  const router = useRouter();

  const [headline, setHeadline] = useState("");
  const [rateMin, setRateMin] = useState(500);
  const [rateMax, setRateMax] = useState(1500);
  const [allowedFields, setAllowedFields] = useState([
    "fullName",
    "city",
    "subject",
    "experience",
    "qualification",
    "studentLevel",
    "mode",
    "bio",
    "availability",
    "timeSlot",
    "profileImage",
    "headline",
    "hourlyRate",
    "rating",
  ]);

  const toggleFieldPermission = (field) => {
    setAllowedFields((prev) =>
      prev.includes(field) ? prev.filter((f) => f !== field) : [...prev, field]
    );
  };

  const handleSelectAllFields = () => {
    setAllowedFields(Object.keys(readableFieldLabels));
  };

  const handleClearAllFields = () => {
    setAllowedFields([]);
  };

  const handleSavePublicSettings = (e) => {
    if (e) e.preventDefault();
    if (!id) return;
    publicSettingsMutation.mutate({
      headline,
      hourlyRate: {
        min: Number(rateMin) || 0,
        max: Number(rateMax) || 0,
        currency: "INR",
      },
      allowedPublicFields: allowedFields,
    });
  };

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    getValues,
    formState: { errors, isSubmitting, isDirty, dirtyFields },
  } = useForm({
    resolver: zodResolver(profileSchema),
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      city: "",
      gender: "",
      dateOfBirth: "",
      role: "student",
      subject: "",
      experience: "",
      studentLevel: "",
      mode: "",
      qualification: "",
      availability: [],
      timeSlot: [],
      bio: "",
    },
  });

  const { data, isLoading } = useAdminUserById(id);
  const currentRole = watch("role") || data?.role || "student";
  const isTeacher = currentRole === "teacher";
  const { data: teacher, isLoading: teacherLoading } = useAdminTeacherById(
    id,
    isTeacher
  );

  const selectedAvailability = watch("availability") || [];
  const selectedTimeSlots = watch("timeSlot") || [];

  const toggleDay = (day) => {
    const current = getValues("availability") || [];
    const updated = current.includes(day)
      ? current.filter((d) => d !== day)
      : [...current, day];
    setValue("availability", updated, { shouldDirty: true });
  };

  const toggleSlot = (slot) => {
    const current = getValues("timeSlot") || [];
    const updated = current.includes(slot)
      ? current.filter((s) => s !== slot)
      : [...current, slot];
    setValue("timeSlot", updated, { shouldDirty: true });
  };

  useEffect(() => {
    if (data || teacher) {
      const rawAvail =
        teacher?.availability ||
        teacher?.tutorProfile?.availability ||
        teacher?.teacherProfile?.availability ||
        teacher?.lead?.availability ||
        data?.availability ||
        data?.tutorProfile?.availability ||
        data?.teacherProfile?.availability ||
        data?.lead?.availability ||
        [];
      const parsedAvail = Array.isArray(rawAvail)
        ? rawAvail
        : typeof rawAvail === "string"
        ? rawAvail
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [];

      const rawSlots =
        teacher?.timeSlot ||
        teacher?.tutorProfile?.timeSlot ||
        teacher?.teacherProfile?.timeSlot ||
        teacher?.lead?.timeSlot ||
        data?.timeSlot ||
        data?.tutorProfile?.timeSlot ||
        data?.teacherProfile?.timeSlot ||
        data?.lead?.timeSlot ||
        [];
      const parsedSlots = Array.isArray(rawSlots)
        ? rawSlots
        : typeof rawSlots === "string"
        ? rawSlots
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [];

      reset({
        fullName:
          data?.fullName ||
          data?.name ||
          teacher?.fullName ||
          teacher?.name ||
          "",
        email: data?.email || teacher?.email || "",
        phone: data?.phone || teacher?.phone || "",
        city:
          teacher?.city ||
          teacher?.address?.city ||
          data?.city ||
          data?.address?.city ||
          teacher?.tutorProfile?.city ||
          data?.tutorProfile?.city ||
          "",
        gender:
          data?.gender ||
          teacher?.gender ||
          data?.tutorProfile?.gender ||
          teacher?.tutorProfile?.gender ||
          "",
        dateOfBirth: data?.dateOfBirth
          ? String(data.dateOfBirth).slice(0, 10)
          : teacher?.dateOfBirth
          ? String(teacher.dateOfBirth).slice(0, 10)
          : "",
        role: data?.role || teacher?.role || "student",
        subject:
          teacher?.subject ||
          teacher?.tutorProfile?.subject ||
          teacher?.teacherProfile?.subject ||
          teacher?.lead?.subject ||
          data?.subject ||
          data?.tutorProfile?.subject ||
          data?.teacherProfile?.subject ||
          data?.lead?.subject ||
          "",
        experience:
          teacher?.experience ||
          teacher?.tutorProfile?.experience ||
          teacher?.teacherProfile?.experience ||
          teacher?.lead?.experience ||
          data?.experience ||
          data?.tutorProfile?.experience ||
          data?.teacherProfile?.experience ||
          data?.lead?.experience ||
          "",
        studentLevel:
          teacher?.studentLevel ||
          teacher?.tutorProfile?.studentLevel ||
          teacher?.teacherProfile?.studentLevel ||
          teacher?.lead?.studentLevel ||
          data?.studentLevel ||
          data?.tutorProfile?.studentLevel ||
          data?.teacherProfile?.studentLevel ||
          data?.lead?.studentLevel ||
          "",
        mode:
          teacher?.mode ||
          teacher?.teachingMode ||
          teacher?.tutorProfile?.mode ||
          teacher?.teacherProfile?.mode ||
          teacher?.lead?.mode ||
          data?.mode ||
          data?.teachingMode ||
          data?.tutorProfile?.mode ||
          data?.teacherProfile?.mode ||
          data?.lead?.mode ||
          "",
        qualification:
          teacher?.qualification ||
          teacher?.tutorProfile?.qualification ||
          teacher?.teacherProfile?.qualification ||
          teacher?.lead?.qualification ||
          data?.qualification ||
          data?.tutorProfile?.qualification ||
          data?.teacherProfile?.qualification ||
          data?.lead?.qualification ||
          "",
        availability: parsedAvail,
        timeSlot: parsedSlots,
        bio:
          teacher?.bio ||
          teacher?.tutorProfile?.bio ||
          teacher?.teacherProfile?.bio ||
          teacher?.lead?.bio ||
          data?.bio ||
          data?.tutorProfile?.bio ||
          data?.teacherProfile?.bio ||
          data?.lead?.bio ||
          "",
      });
    }
  }, [data, teacher, reset]);

  useEffect(() => {
    if (teacher) {
      if (teacher.headline) {
        setHeadline(teacher.headline);
      } else if (teacher.subject) {
        setHeadline(`${teacher.subject} Educator`);
      }
      if (
        teacher.hourlyRate?.min !== undefined &&
        teacher.hourlyRate?.min !== null
      ) {
        setRateMin(teacher.hourlyRate.min);
      }
      if (
        teacher.hourlyRate?.max !== undefined &&
        teacher.hourlyRate?.max !== null
      ) {
        setRateMax(teacher.hourlyRate.max);
      }
      if (
        Array.isArray(teacher.allowedPublicFields) &&
        teacher.allowedPublicFields.length > 0
      ) {
        setAllowedFields(teacher.allowedPublicFields);
      }
    }
  }, [teacher]);

  const onSubmit = async (formData) => {
    if (!isDirty) {
      toast.error("No changes detected");
      return;
    }
    const updatedData = getDirtyValues(dirtyFields, formData);
    try {
      if (isTeacher || data?.role === "teacher") {
        await teacherUpdate.mutateAsync(updatedData);
      } else {
        await updateMutation.mutateAsync(updatedData);
      }
    } catch {
      // Handled by React Query onError handler
    }
  };

  const handleApproveUserClick = () => {
    if (!id) return;
    approveUserMutation.mutate();
  };

  const handleRejectUserClick = () => {
    if (!id) return;
    rejectUserMutation.mutate();
  };

  const handleBlockUserClick = () => {
    if (!id) return;
    blockUserMutation.mutate({ reason });
  };

  const handleUnblockUserClick = () => {
    if (!id) return;
    unblockUserMutation.mutate();
  };

  const handlePublishTeacher = () => {
    if (!id) return;
    publishTeacherMutation.mutate({
      headline,
      hourlyRate: {
        min: Number(rateMin) || 0,
        max: Number(rateMax) || 0,
        currency: "INR",
      },
      allowedPublicFields: allowedFields,
    });
  };

  const handleUnpublishTeacher = () => {
    if (!id) return;
    unpublishTeacherMutation.mutate();
  };

  if (isLoading || (data?.role === "teacher" && teacherLoading && !teacher)) {
    return <PortalSkeleton type="profile" />;
  }

  const resolvedSubject =
    teacher?.subject ||
    data?.subject ||
    teacher?.tutorProfile?.subject ||
    data?.tutorProfile?.subject ||
    data?.lead?.subject;
  const resolvedExp =
    teacher?.experience ||
    data?.experience ||
    teacher?.tutorProfile?.experience ||
    data?.tutorProfile?.experience ||
    data?.lead?.experience;
  const resolvedQual =
    teacher?.qualification ||
    data?.qualification ||
    teacher?.tutorProfile?.qualification ||
    data?.tutorProfile?.qualification ||
    data?.lead?.qualification;
  const resolvedMode =
    teacher?.mode ||
    teacher?.teachingMode ||
    data?.mode ||
    data?.teachingMode ||
    teacher?.tutorProfile?.mode;

  return (
    <div className="mx-auto max-w-6xl space-y-5 pb-10">
      <PortalPageHeader
        title={data?.fullName || data?.name || "User Profile"}
        description="Inspect details, update credentials and availability, and manage account access."
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Users & Students", href: "/admin-panel/student" },
          { label: `#${id?.slice(-6).toUpperCase() || "User"}` },
        ]}
        meta={
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">
              {capitalizeFirstLetter(data?.role || "student")}
            </span>
            <PortalBadge variant={data?.approvalStatus || "pending"} size="sm">
              {data?.approvalStatus || "pending"}
            </PortalBadge>
            <PortalBadge variant={data?.status || "active"} size="sm">
              {data?.status || "active"}
            </PortalBadge>
          </div>
        }
        actions={
          <button
            type="button"
            onClick={() => router.push("/admin-panel/student")}
            className="inline-flex h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to directory
          </button>
        }
      />

      {/* Compact Identity Summary */}
      <PortalCard padding="p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3.5">
            <div className="relative shrink-0">
              <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl border border-yellow-200 bg-yellow-50 text-xl font-semibold text-yellow-900">
                {data?.profileImage ? (
                  <img
                    src={data.profileImage}
                    alt={data?.fullName || "User"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  (data?.fullName?.charAt(0) || data?.name?.charAt(0) || "U").toUpperCase()
                )}
              </div>
              <span
                className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white ${
                  data?.status === "active"
                    ? "bg-emerald-500"
                    : data?.status === "blocked"
                    ? "bg-rose-500"
                    : "bg-amber-500"
                }`}
                title={`Account: ${data?.status || "active"}`}
              />
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-base font-semibold text-slate-900">
                  {data?.fullName || data?.name || "Unnamed User"}
                </h2>
                <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
                  #{id?.slice(-6).toUpperCase()}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                <span className="inline-flex min-w-0 items-center gap-1.5 break-all">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span className="text-slate-700">{data?.email || "No email"}</span>
                </span>
                {data?.phone && (
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="font-mono text-slate-700">{data.phone}</span>
                  </span>
                )}
                {(data?.city || data?.address?.city) && (
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="text-slate-700">
                      {data.city || data.address?.city}
                    </span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {isTeacher && (
            <div className="flex shrink-0 items-center gap-2 border-t border-slate-100 pt-3 sm:border-t-0 sm:pt-0">
              <span className="text-xs text-slate-400">Directory</span>
              <PortalBadge
                variant={teacher?.isPublished ? "active" : "default"}
                size="sm"
              >
                {teacher?.isPublished ? "Public" : "Private"}
              </PortalBadge>
            </div>
          )}
        </div>

        {isTeacher && (resolvedSubject || resolvedExp || resolvedQual || resolvedMode) && (
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200/70 bg-slate-50/70 p-2.5 min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                Subject
              </p>
              <p className="mt-0.5 truncate text-xs font-semibold text-slate-900">
                {resolvedSubject || "Not set"}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200/70 bg-slate-50/70 p-2.5 min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                Experience
              </p>
              <p className="mt-0.5 truncate text-xs font-semibold text-slate-800">
                {resolvedExp || "N/A"}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200/70 bg-slate-50/70 p-2.5 min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                Qualification
              </p>
              <p className="mt-0.5 truncate text-xs font-semibold text-slate-800">
                {resolvedQual || "N/A"}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200/70 bg-slate-50/70 p-2.5 min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                Mode
              </p>
              <p className="mt-0.5 truncate text-xs font-semibold text-slate-800">
                {resolvedMode || "N/A"}
              </p>
            </div>
          </div>
        )}
      </PortalCard>

      {/* Main Edit Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <PortalCard header="Personal & contact information">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <PortalInput
              label="Full name"
              icon={User}
              placeholder="e.g. John Doe"
              error={errors.fullName?.message}
              {...register("fullName")}
            />

            <PortalInput
              label="Email address"
              icon={Mail}
              disabled
              helperText="Email address cannot be changed."
              error={errors.email?.message}
              {...register("email")}
            />

            <PortalInput
              label="Phone number"
              icon={Phone}
              placeholder="e.g. +91 98552 93752"
              error={errors.phone?.message}
              {...register("phone")}
            />

            <PortalInput
              label="City / location"
              icon={MapPin}
              placeholder="e.g. Chandigarh, Mohali"
              error={errors.city?.message}
              {...register("city")}
            />

            <PortalSelect
              label="System role"
              icon={Shield}
              disabled={true}
              error={errors.role?.message}
              {...register("role")}
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher / Tutor</option>
            </PortalSelect>

            <PortalSelect
              label="Gender"
              error={errors.gender?.message}
              {...register("gender")}
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </PortalSelect>

            <PortalInput
              label="Date of birth"
              icon={Calendar}
              type="date"
              error={errors.dateOfBirth?.message}
              {...register("dateOfBirth")}
            />
          </div>
        </PortalCard>

        {isTeacher && (
          <PortalCard
            header="Tutor profile & teaching credentials"
            description="Fields collected during tutor onboarding, applications, and teacher registration."
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <PortalSelect
                label="Primary subject"
                icon={BookOpen}
                error={errors.subject?.message}
                {...register("subject")}
              >
                <option value="">Select primary subject</option>
                {tutorSubjectOptions.map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
              </PortalSelect>

              <PortalSelect
                label="Teaching experience"
                error={errors.experience?.message}
                {...register("experience")}
              >
                <option value="">Select experience level</option>
                {experienceOptions.map((exp) => (
                  <option key={exp} value={exp}>
                    {exp}
                  </option>
                ))}
              </PortalSelect>

              <PortalSelect
                label="Highest qualification"
                icon={GraduationCap}
                error={errors.qualification?.message}
                {...register("qualification")}
              >
                <option value="">Select qualification</option>
                {qualificationOptions.map((qual) => (
                  <option key={qual} value={qual}>
                    {qual}
                  </option>
                ))}
              </PortalSelect>

              <PortalSelect
                label="Target student level"
                error={errors.studentLevel?.message}
                {...register("studentLevel")}
              >
                <option value="">Select student level</option>
                {studentLevelOptions.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </PortalSelect>

              <PortalSelect
                label="Teaching mode"
                icon={Laptop}
                error={errors.mode?.message}
                {...register("mode")}
              >
                <option value="">Select teaching mode</option>
                {teachingModeOptions.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </PortalSelect>

              <div className="sm:col-span-2">
                <PortalTextArea
                  label="Tutor bio / description"
                  placeholder="Brief introduction, teaching methodology, or specializations..."
                  rows={3}
                  error={errors.bio?.message}
                  {...register("bio")}
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
                  <Calendar className="h-3.5 w-3.5 text-yellow-600" />
                  Available days
                </div>
                <div className="flex flex-wrap gap-2">
                  {tutorAvailabilityOptions.map((day) => {
                    const active = selectedAvailability.includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => toggleDay(day)}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? "border-yellow-500/50 bg-yellow-400 text-slate-950 font-semibold"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
                  <Clock className="h-3.5 w-3.5 text-yellow-600" />
                  Preferred time slots
                </div>
                <div className="flex flex-wrap gap-2">
                  {tutorTimeSlots.map((slot) => {
                    const active = selectedTimeSlots.includes(slot);
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => toggleSlot(slot)}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? "border-yellow-500/50 bg-yellow-400 text-slate-950 font-semibold"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </PortalCard>
        )}

        <div className="flex flex-col-reverse items-stretch justify-end gap-2.5 rounded-xl border border-slate-200/80 bg-white p-4 sm:flex-row sm:items-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <PortalButton
            variant="outline"
            type="button"
            icon={RotateCcw}
            onClick={() => reset()}
            disabled={!isDirty}
          >
            Reset changes
          </PortalButton>

          <PortalButton
            type="submit"
            icon={Save}
            isLoading={
              isSubmitting ||
              updateMutation.isPending ||
              teacherUpdate.isPending
            }
            disabled={
              !isDirty ||
              isSubmitting ||
              updateMutation.isPending ||
              teacherUpdate.isPending
            }
          >
            Save profile changes
          </PortalButton>
        </div>
      </form>

      {/* Public Website Directory (Teachers only) */}
      {isTeacher && (
        <PortalCard
          header={
            <div className="flex flex-wrap items-center gap-2">
              <Globe className="h-4 w-4 text-yellow-600" />
              <h2 className="text-[15px] font-semibold text-slate-900">
                Public Website Directory
              </h2>
            </div>
          }
          description="Control whether this tutor appears in public listings and choose which fields are visible."
          action={
            <PortalBadge
              variant={teacher?.isPublished ? "active" : "default"}
              size="sm"
            >
              {teacher?.isPublished ? "Live on website" : "Private"}
            </PortalBadge>
          }
        >
          <div className="space-y-5">
            {/* Publication Toggle Banner */}
            <div
              className={`rounded-xl border p-4 ${
                teacher?.isPublished
                  ? "border-emerald-200 bg-emerald-50/50"
                  : "border-slate-200 bg-slate-50/70"
              }`}
            >
              <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3 min-w-0">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                      teacher?.isPublished
                        ? "border-emerald-200 bg-emerald-100/80 text-emerald-700"
                        : "border-slate-200 bg-white text-slate-500"
                    }`}
                  >
                    {teacher?.isPublished ? (
                      <Globe className="h-4 w-4" />
                    ) : (
                      <EyeOff className="h-4 w-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-slate-900">
                      {teacher?.isPublished
                        ? "Published on public directory"
                        : "Hidden from public directory"}
                    </h4>
                    <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                      {teacher?.isPublished
                        ? "Visible to prospective students browsing tutors on the website."
                        : "Only academy administrators can view this tutor profile."}
                    </p>
                    {teacher?.publishedAt && teacher?.isPublished && (
                      <p className="mt-1 text-[11px] font-medium text-emerald-700">
                        Published {new Date(teacher.publishedAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>

                <div className="w-full shrink-0 sm:w-auto">
                  {teacher?.isPublished ? (
                    <PortalButton
                      type="button"
                      variant="dangerOutline"
                      icon={EyeOff}
                      isLoading={unpublishTeacherMutation.isPending}
                      onClick={handleUnpublishTeacher}
                      className="w-full sm:w-auto"
                    >
                      Make private
                    </PortalButton>
                  ) : (
                    <PortalButton
                      type="button"
                      variant="primary"
                      icon={Globe}
                      isLoading={publishTeacherMutation.isPending}
                      onClick={handlePublishTeacher}
                      className="w-full sm:w-auto"
                    >
                      Publish profile
                    </PortalButton>
                  )}
                </div>
              </div>
            </div>

            {/* Public Specs & Field Permissions */}
            <form
              onSubmit={handleSavePublicSettings}
              className="space-y-4 border-t border-slate-100 pt-4"
            >
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="space-y-3.5 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 lg:col-span-5">
                  <div className="flex items-center justify-between border-b border-slate-200/70 pb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600">
                      <SlidersHorizontal className="h-3.5 w-3.5 text-yellow-600" />
                      Directory specs
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {headline?.length || 0}/80
                    </span>
                  </div>

                  <PortalInput
                    label="Public headline / tagline"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    placeholder="e.g. Certified French Instructor"
                    helperText="Shown on public tutor discovery cards."
                  />

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <PortalInput
                      label="Min rate (₹/hr)"
                      type="number"
                      min="0"
                      step="50"
                      value={rateMin}
                      onChange={(e) => setRateMin(Number(e.target.value))}
                    />
                    <PortalInput
                      label="Max rate (₹/hr)"
                      type="number"
                      min="0"
                      step="50"
                      value={rateMax}
                      onChange={(e) => setRateMax(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="space-y-3 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 lg:col-span-7">
                  <div className="flex flex-col gap-2 border-b border-slate-200/70 pb-2 sm:flex-row sm:items-center sm:justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600">
                      <ShieldCheck className="h-3.5 w-3.5 text-yellow-600" />
                      Allowed public fields
                    </span>
                    <span className="self-start rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 sm:self-auto tabular-nums">
                      {allowedFields.length} / {Object.keys(readableFieldLabels).length} visible
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11px] text-slate-500">
                      Only checked fields appear on public tutor cards.
                    </p>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handleSelectAllFields}
                        className="rounded-md border border-yellow-200 bg-yellow-50 px-2.5 py-1 text-[11px] font-medium text-yellow-900 hover:bg-yellow-100 cursor-pointer"
                      >
                        Select all
                      </button>
                      <button
                        type="button"
                        onClick={handleClearAllFields}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>
                  </div>

                  <div className="grid max-h-80 grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
                    {Object.entries(readableFieldLabels).map(([fieldKey, label]) => {
                      const isChecked = allowedFields.includes(fieldKey);
                      return (
                        <label
                          key={fieldKey}
                          className={`flex min-h-[44px] cursor-pointer select-none items-center gap-2.5 rounded-lg border px-3 py-2 text-xs transition-colors ${
                            isChecked
                              ? "border-yellow-300 bg-yellow-50/70 font-medium text-slate-900"
                              : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleFieldPermission(fieldKey)}
                            className="h-4 w-4 shrink-0 cursor-pointer rounded accent-yellow-500"
                          />
                          <span className="truncate">{label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-slate-100 pt-3 sm:flex-row sm:items-center">
                <p className="inline-flex items-center gap-1.5 text-[11px] text-slate-500">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  Changes sync across the public directory immediately.
                </p>
                <PortalButton
                  type="submit"
                  icon={Save}
                  disabled={publicSettingsMutation.isPending}
                  isLoading={publicSettingsMutation.isPending}
                  className="w-full sm:w-auto"
                >
                  Save directory permissions
                </PortalButton>
              </div>
            </form>
          </div>
        </PortalCard>
      )}

      {/* Administrative Account Actions */}
      <PortalCard
        header="Account access actions"
        description="Approve, reject, block, or unblock this account."
      >
        <div className="flex flex-col flex-wrap gap-2.5 sm:flex-row">
          {isTeacher &&
            data?.approvalStatus === "approved" &&
            data?.status === "active" &&
            (teacher?.isPublished ? (
              <PortalButton
                variant="outline"
                icon={EyeOff}
                isLoading={unpublishTeacherMutation.isPending}
                onClick={handleUnpublishTeacher}
              >
                Make private
              </PortalButton>
            ) : (
              <PortalButton
                variant="primary"
                icon={Globe}
                isLoading={publishTeacherMutation.isPending}
                onClick={handlePublishTeacher}
              >
                Publish to website
              </PortalButton>
            ))}

          {data?.approvalStatus === "pending" && (
            <>
              <PortalButton
                variant="primary"
                icon={CheckCircle2}
                isLoading={approveUserMutation.isPending}
                onClick={handleApproveUserClick}
              >
                Approve account
              </PortalButton>
              <PortalButton
                variant="danger"
                icon={X}
                isLoading={rejectUserMutation.isPending}
                onClick={handleRejectUserClick}
              >
                Reject account
              </PortalButton>
            </>
          )}

          {data?.approvalStatus === "approved" && data?.status === "active" && (
            <PortalButton
              variant="dangerOutline"
              icon={Ban}
              onClick={() => setOpen(true)}
            >
              Block account
            </PortalButton>
          )}

          {data?.approvalStatus === "approved" && data?.status === "blocked" && (
            <PortalButton
              variant="primary"
              icon={CheckCircle2}
              isLoading={unblockUserMutation.isPending}
              onClick={handleUnblockUserClick}
            >
              Unblock account
            </PortalButton>
          )}

          {data?.approvalStatus === "rejected" && (
            <PortalButton
              variant="primary"
              icon={CheckCircle2}
              isLoading={approveUserMutation.isPending}
              onClick={handleApproveUserClick}
            >
              Approve account
            </PortalButton>
          )}
        </div>
      </PortalCard>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Block User Account"
        subtitle="Provide a reason before restricting access."
        actions={
          <div className="flex w-full flex-col-reverse justify-end gap-2 sm:w-auto sm:flex-row">
            <PortalButton
              variant="outline"
              size="sm"
              onClick={() => setOpen(false)}
            >
              Cancel
            </PortalButton>
            <PortalButton
              variant="danger"
              size="sm"
              isLoading={blockUserMutation.isPending}
              onClick={handleBlockUserClick}
            >
              Confirm block
            </PortalButton>
          </div>
        }
      >
        <PortalTextArea
          label="Reason for blocking"
          rows={4}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Explain why this account is being blocked..."
        />
      </Modal>
    </div>
  );
}

function getDirtyValues(dirtyFields, allValues) {
  if (dirtyFields === true) {
    return allValues;
  }
  if (
    !dirtyFields ||
    typeof dirtyFields !== "object" ||
    allValues === null ||
    typeof allValues !== "object"
  ) {
    return allValues;
  }
  if (Array.isArray(allValues)) {
    return allValues;
  }
  return Object.fromEntries(
    Object.keys(dirtyFields)
      .filter(
        (key) => dirtyFields[key] !== undefined && dirtyFields[key] !== false
      )
      .map((key) => [key, getDirtyValues(dirtyFields[key], allValues[key])])
  );
}
