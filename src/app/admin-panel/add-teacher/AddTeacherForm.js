"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  User,
  Mail,
  Phone,
  GraduationCap,
  BookOpen,
  MapPin,
  IndianRupee,
  Check,
  UserCheck,
} from "lucide-react";
import { toast } from "sonner";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalTextArea from "@/app/Components/portal-ui/PortalTextArea";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import { useAdminCreateTeacherMutation } from "@/app/mutations/AdminMutations";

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
  "Both (Online & Offline)",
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

export default function AddTeacherForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    gender: "",
    password: "",
    subject: "",
    customSubject: "",
    experience: "",
    qualification: "",
    studentLevel: "",
    mode: "Online Classes",
    city: "",
    hourlyRate: "",
    bio: "",
    availability: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    timeSlot: ["6:00 PM - 9:00 PM"],
  });

  const createTeacherMutation = useAdminCreateTeacherMutation(() => {
    router.push("/admin-panel/student");
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const toggleAvailability = (day) => {
    setForm((prev) => {
      const exists = prev.availability.includes(day);
      return {
        ...prev,
        availability: exists
          ? prev.availability.filter((d) => d !== day)
          : [...prev.availability, day],
      };
    });
  };

  const toggleTimeSlot = (slot) => {
    setForm((prev) => {
      const exists = prev.timeSlot.includes(slot);
      return {
        ...prev,
        timeSlot: exists
          ? prev.timeSlot.filter((s) => s !== slot)
          : [...prev.timeSlot, slot],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.firstName.trim()) {
      toast.error("Please enter the teacher's first name.");
      return;
    }

    const cleanEmail = form.email.trim().toLowerCase();
    if (!cleanEmail) {
      toast.error("Please enter an email address for the teacher.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    const resolvedSubject =
      form.subject === "Other Subject"
        ? form.customSubject.trim()
        : form.subject.trim();

    const fullName = `${form.firstName.trim()} ${form.lastName.trim()}`.trim();

    const payload = {
      fullName,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: cleanEmail,
      phone: form.phone.trim(),
      gender: form.gender || undefined,
      password: form.password.trim() || undefined,
      subject: resolvedSubject,
      experience: form.experience || undefined,
      qualification: form.qualification || undefined,
      studentLevel: form.studentLevel || undefined,
      mode: form.mode || "Online Classes",
      city: form.city.trim(),
      hourlyRate: form.hourlyRate.trim(),
      bio: form.bio.trim(),
      availability: form.availability,
      timeSlot: form.timeSlot,
    };

    await createTeacherMutation.mutateAsync(payload);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-5xl space-y-5 pb-10"
    >
      <PortalPageHeader
        title="Add New Teacher"
        description="Register, configure teaching credentials, and onboard an educator into the academy."
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Users & Students", href: "/admin-panel/student" },
          { label: "Add Teacher" },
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
            <UserCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">
              Direct teacher onboarding
            </p>
            <p className="text-xs text-slate-500">
              Creates a verified instructor account and emails their login credentials automatically.
            </p>
          </div>
        </div>
      </PortalCard>

      <PortalCard header="Personal & account information">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <PortalInput
            label="First name"
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            placeholder="e.g. Ramesh"
            icon={User}
            required
          />
          <PortalInput
            label="Last name"
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            placeholder="e.g. Verma"
            icon={User}
          />
          <PortalInput
            label="Email address"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="teacher@example.com"
            icon={Mail}
            required
          />
          <PortalInput
            label="Phone number"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98552 93752"
            icon={Phone}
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
            label="Default password (optional)"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Auto-generated if left empty"
            helperText="Leave blank to auto-generate a secure password."
          />
        </div>
      </PortalCard>

      <PortalCard header="Teaching & professional qualifications">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-2">
            <PortalSelect
              label="Primary subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              icon={BookOpen}
            >
              <option value="">Select subject</option>
              {tutorSubjectOptions.map((subj) => (
                <option key={subj} value={subj}>
                  {subj}
                </option>
              ))}
            </PortalSelect>

            {form.subject === "Other Subject" && (
              <PortalInput
                name="customSubject"
                placeholder="Enter custom subject name..."
                value={form.customSubject}
                onChange={handleChange}
                required
              />
            )}
          </div>

          <PortalSelect
            label="Teaching mode"
            name="mode"
            value={form.mode}
            onChange={handleChange}
          >
            {teachingModeOptions.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </PortalSelect>

          <PortalSelect
            label="Teaching experience"
            name="experience"
            value={form.experience}
            onChange={handleChange}
          >
            <option value="">Select experience</option>
            {experienceOptions.map((exp) => (
              <option key={exp} value={exp}>
                {exp}
              </option>
            ))}
          </PortalSelect>

          <PortalSelect
            label="Highest qualification"
            name="qualification"
            value={form.qualification}
            onChange={handleChange}
            icon={GraduationCap}
          >
            <option value="">Select qualification</option>
            {qualificationOptions.map((q) => (
              <option key={q} value={q}>
                {q}
              </option>
            ))}
          </PortalSelect>

          <PortalSelect
            label="Target student level"
            name="studentLevel"
            value={form.studentLevel}
            onChange={handleChange}
          >
            <option value="">Select target level</option>
            {studentLevelOptions.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </PortalSelect>

          <PortalInput
            label="City / location"
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="e.g. Chandigarh"
            icon={MapPin}
          />

          <PortalInput
            label="Hourly rate (optional)"
            name="hourlyRate"
            value={form.hourlyRate}
            onChange={handleChange}
            placeholder="e.g. 500"
            icon={IndianRupee}
          />
        </div>
      </PortalCard>

      <PortalCard header="Availability & preferred schedule">
        <div className="space-y-5">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-700">
              Available days
            </p>
            <div className="flex flex-wrap gap-2">
              {tutorAvailabilityOptions.map((day) => {
                const selected = form.availability.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleAvailability(day)}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer ${
                      selected
                        ? "border-yellow-500/50 bg-yellow-400 text-slate-950 font-semibold"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {selected && <Check className="h-3 w-3" />}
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
            <div className="flex flex-wrap gap-2">
              {tutorTimeSlots.map((slot) => {
                const selected = form.timeSlot.includes(slot);
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => toggleTimeSlot(slot)}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer ${
                      selected
                        ? "border-yellow-500/50 bg-yellow-400 text-slate-950 font-semibold"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {selected && <Check className="h-3 w-3" />}
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </PortalCard>

      <PortalCard header="Professional summary / bio">
        <PortalTextArea
          name="bio"
          value={form.bio}
          onChange={handleChange}
          rows={4}
          placeholder="Brief background, achievements, teaching methodology, or intro for the teacher..."
          helperText="Displayed to students and parents when browsing instructors or reviewing matches."
        />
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
          isLoading={createTeacherMutation.isPending}
          disabled={createTeacherMutation.isPending}
        >
          {createTeacherMutation.isPending
            ? "Creating teacher..."
            : "Save teacher profile"}
        </PortalButton>
      </div>
    </form>
  );
}
