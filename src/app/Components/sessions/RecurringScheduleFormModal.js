"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Repeat, Save, Search, Users } from "lucide-react";
import { toast } from "sonner";
import Modal from "@/app/Components/ui/Modals";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalTextArea from "@/app/Components/portal-ui/PortalTextArea";
import { SESSION_PLATFORMS, SESSION_TIMEZONES } from "@/Utils/formatSessionDate";

const WEEKDAYS = [
  { day: 1, label: "Mon" },
  { day: 2, label: "Tue" },
  { day: 3, label: "Wed" },
  { day: 4, label: "Thu" },
  { day: 5, label: "Fri" },
  { day: 6, label: "Sat" },
  { day: 0, label: "Sun" },
];

function todayYmd() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function buildInitial(schedule, initialScope = "future") {
  return {
    title: schedule?.title || "",
    description: schedule?.description || "",
    notes: schedule?.notes || "",
    course: schedule?.course?._id || schedule?.course || "",
    batch: schedule?.batch?._id || schedule?.batch || "",
    teacher: schedule?.teacher?._id || schedule?.teacher || "",
    students: Array.isArray(schedule?.students)
      ? schedule.students.map((s) => (typeof s === "object" ? s._id : s))
      : [],
    daysOfWeek: Array.isArray(schedule?.daysOfWeek) ? schedule.daysOfWeek : [1, 3, 5],
    startTimeLocal: schedule?.startTimeLocal || "18:00",
    durationMinutes: schedule?.durationMinutes || 60,
    timezone: schedule?.timezone || "Asia/Kolkata",
    startDate: schedule?.startDate || todayYmd(),
    endDate: schedule?.endDate || "",
    generationWindowDays: schedule?.generationWindowDays || 30,
    platform: schedule?.platform || "zoom",
    manualMeetingLink: schedule?.manualMeetingLink || "",
    scope: initialScope,
    reason: "",
  };
}

function RecurringFormBody({ schedule, options, onSubmit, isEditing, initialScope }) {
  const [form, setForm] = useState(() => buildInitial(schedule, initialScope));
  const [studentQuery, setStudentQuery] = useState("");

  const teachers = options.teachers || [];
  const students = useMemo(() => options.students || [], [options.students]);
  const courses = options.courses || [];
  const batches = useMemo(() => options.batches || [], [options.batches]);

  const filteredBatches = useMemo(() => {
    if (!form.course) return batches;
    return batches.filter((b) => String(b.course) === String(form.course));
  }, [batches, form.course]);

  const filteredStudents = useMemo(() => {
    const q = studentQuery.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) =>
        (s.fullName || "").toLowerCase().includes(q) ||
        (s.email || "").toLowerCase().includes(q)
    );
  }, [students, studentQuery]);

  const update = (k, v) => setForm((prev) => ({ ...prev, [k]: v }));

  const toggleDay = (d) => {
    setForm((prev) => ({
      ...prev,
      daysOfWeek: prev.daysOfWeek.includes(d)
        ? prev.daysOfWeek.filter((x) => x !== d)
        : [...prev.daysOfWeek, d],
    }));
  };

  const toggleStudent = (id) => {
    setForm((prev) => ({
      ...prev,
      students: prev.students.includes(id)
        ? prev.students.filter((sid) => sid !== id)
        : [...prev.students, id],
    }));
  };

  const handleLoadBatch = () => {
    const found = batches.find((b) => b._id === form.batch);
    if (!found || !Array.isArray(found.students) || found.students.length === 0) {
      toast.info("This batch has no enrolled students to load.");
      return;
    }
    const batchStudentIds = found.students.map((id) => id.toString());
    const trainerId = found.trainers?.[0]?.toString();
    setForm((prev) => ({
      ...prev,
      students: Array.from(new Set([...prev.students, ...batchStudentIds])),
      teacher: prev.teacher || trainerId || "",
    }));
    toast.success(`Loaded ${batchStudentIds.length} student(s) from ${found.name}.`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanTitle = form.title.trim();
    if (cleanTitle.length < 3) {
      return toast.error("Schedule title must be at least 3 characters.");
    }
    if (!form.teacher) return toast.error("Please select a teacher.");
    if (!Array.isArray(form.students) || form.students.length === 0) {
      return toast.error("Please assign at least one student to the recurring schedule.");
    }
    if (form.daysOfWeek.length === 0) return toast.error("Select at least one day of the week.");
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(form.startTimeLocal)) {
      return toast.error("Please select a valid start time.");
    }
    const dur = Number(form.durationMinutes);
    if (!Number.isInteger(dur) || dur < 15 || dur > 480) {
      return toast.error("Duration must be a whole number between 15 and 480 minutes.");
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.startDate)) {
      return toast.error("Please select a valid start date.");
    }
    if (form.endDate) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(form.endDate)) {
        return toast.error("Please select a valid end date.");
      }
      if (form.endDate < form.startDate) {
        return toast.error("End date must be on or after start date.");
      }
    }
    const winDays = Number(form.generationWindowDays);
    if (!Number.isInteger(winDays) || winDays < 7 || winDays > 90) {
      return toast.error("Auto-generate window must be a whole number between 7 and 90 days.");
    }
    const cleanLink = form.platform === "zoom" ? "" : form.manualMeetingLink.trim();
    if (cleanLink) {
      try {
        const parsed = new URL(cleanLink);
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
          return toast.error("Manual meeting link must start with http:// or https://.");
        }
      } catch {
        return toast.error("Please enter a valid meeting URL.");
      }
    }

    onSubmit({
      title: cleanTitle,
      description: form.description.trim(),
      notes: form.notes.trim(),
      course: form.course || null,
      batch: form.batch || null,
      teacher: form.teacher,
      students: form.students,
      daysOfWeek: form.daysOfWeek,
      startTimeLocal: form.startTimeLocal,
      durationMinutes: dur,
      timezone: form.timezone,
      startDate: form.startDate,
      endDate: form.endDate || null,
      generationWindowDays: winDays,
      platform: form.platform,
      manualMeetingLink: cleanLink,
      ...(isEditing ? { scope: form.scope, reason: form.reason.trim() } : {}),
    });
  };

  const showBasicWarning = form.platform === "zoom" && Number(form.durationMinutes) > 40;

  return (
    <form
      id="recurring-schedule-form"
      onSubmit={handleSubmit}
      className="space-y-5 p-4 sm:p-6 overflow-y-auto"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <PortalInput
          label="Series Title"
          name="title"
          required
          placeholder="e.g. French A1 Evening Cohort"
          value={form.title}
          onChange={(e) => update("title", e.target.value)}
          containerClassName="sm:col-span-2"
        />

        <PortalSelect
          label="Course (optional)"
          name="course"
          value={form.course}
          onChange={(e) => setForm((p) => ({ ...p, course: e.target.value, batch: "" }))}
        >
          <option value="">No course / Custom</option>
          {courses.map((c) => (
            <option key={c._id} value={c._id}>
              {c.title}
            </option>
          ))}
        </PortalSelect>

        <div className="flex flex-col gap-1.5 min-w-0">
          <PortalSelect
            label="Batch (optional)"
            name="batch"
            value={form.batch}
            onChange={(e) => {
              const bId = e.target.value;
              const found = batches.find((b) => b._id === bId);
              setForm((p) => ({
                ...p,
                batch: bId,
                course: found?.course ? String(found.course) : p.course,
              }));
            }}
          >
            <option value="">No batch linked</option>
            {filteredBatches.map((b) => (
              <option key={b._id} value={b._id}>
                {b.name}
              </option>
            ))}
          </PortalSelect>
          {form.batch && (
            <button
              type="button"
              onClick={handleLoadBatch}
              className="self-start inline-flex items-center gap-1 text-[11px] font-semibold text-yellow-800 hover:underline cursor-pointer"
            >
              <Users className="h-3 w-3" />
              Load enrolled students & primary trainer
            </button>
          )}
        </div>

        <PortalSelect
          label="Assigned Teacher"
          name="teacher"
          required
          value={form.teacher}
          onChange={(e) => update("teacher", e.target.value)}
        >
          <option value="">Select approved teacher</option>
          {teachers.map((t) => (
            <option key={t._id} value={t._id}>
              {t.fullName} ({t.email})
            </option>
          ))}
        </PortalSelect>

        <PortalSelect
          label="Platform"
          name="platform"
          value={form.platform}
          onChange={(e) => update("platform", e.target.value)}
          options={SESSION_PLATFORMS}
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-800">
          Recurring Days <span className="text-rose-600">*</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {WEEKDAYS.map((w) => {
            const active = form.daysOfWeek.includes(w.day);
            return (
              <button
                key={w.day}
                type="button"
                onClick={() => toggleDay(w.day)}
                className={`min-h-[36px] min-w-[48px] rounded-lg border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "border-yellow-500/60 bg-yellow-400 text-slate-950"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {w.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <PortalInput
          label="Start Time"
          name="startTimeLocal"
          type="time"
          required
          value={form.startTimeLocal}
          onChange={(e) => update("startTimeLocal", e.target.value)}
        />
        <PortalInput
          label="Duration (min)"
          name="durationMinutes"
          type="number"
          min={15}
          max={480}
          step={5}
          required
          value={form.durationMinutes}
          onChange={(e) => update("durationMinutes", e.target.value)}
        />
        <PortalSelect
          label="Timezone"
          name="timezone"
          required
          value={form.timezone}
          onChange={(e) => update("timezone", e.target.value)}
          options={SESSION_TIMEZONES}
        />
      </div>

      {showBasicWarning && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-900">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <p>
            Zoom Basic plan limits group meetings to <strong>40 minutes</strong>. You can still
            schedule {form.durationMinutes}-minute sessions, and upgrading to Zoom Pro removes
            the cap without redesigning the schedule.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <PortalInput
          label="Start Date"
          name="startDate"
          type="date"
          required
          value={form.startDate}
          onChange={(e) => update("startDate", e.target.value)}
        />
        <PortalInput
          label="End Date (optional)"
          name="endDate"
          type="date"
          value={form.endDate}
          onChange={(e) => update("endDate", e.target.value)}
        />
        <PortalInput
          label="Auto-generate window (days)"
          name="generationWindowDays"
          type="number"
          min={7}
          max={90}
          value={form.generationWindowDays}
          onChange={(e) => update("generationWindowDays", e.target.value)}
        />
      </div>

      {form.platform !== "zoom" && (
        <PortalInput
          label="Manual Meeting Link (optional)"
          name="manualMeetingLink"
          type="url"
          placeholder="https://meet.google.com/..."
          value={form.manualMeetingLink}
          onChange={(e) => update("manualMeetingLink", e.target.value)}
        />
      )}

      {isEditing && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5">
          <PortalSelect
            label="Update Scope"
            name="scope"
            value={form.scope}
            onChange={(e) => update("scope", e.target.value)}
            options={[
              { value: "future", label: "This and future sessions" },
              { value: "all", label: "Entire schedule (all scheduled sessions)" },
              { value: "template_only", label: "Template only (new future sessions)" },
            ]}
          />
          <PortalInput
            label="Reason (optional)"
            name="reason"
            placeholder="e.g. Updated batch timing"
            value={form.reason}
            onChange={(e) => update("reason", e.target.value)}
          />
        </div>
      )}

      <div className="space-y-2 rounded-xl border border-slate-200/90 bg-slate-50/50 p-3.5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <label className="text-xs font-semibold text-slate-800">
            Assigned Students <span className="text-rose-600">*</span> ({form.students.length} selected)
          </label>
          <div className="w-full sm:w-56">
            <PortalInput
              icon={Search}
              aria-label="Filter students"
              placeholder="Search students..."
              value={studentQuery}
              onChange={(e) => setStudentQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="max-h-40 overflow-y-auto rounded-lg border border-slate-200/80 bg-white divide-y divide-slate-100">
          {filteredStudents.length === 0 ? (
            <p className="p-3 text-xs text-slate-500">No matching students found.</p>
          ) : (
            filteredStudents.map((stu) => {
              const checked = form.students.includes(stu._id);
              return (
                <label
                  key={stu._id}
                  className={`flex items-center gap-2.5 px-3 py-2 text-xs cursor-pointer hover:bg-slate-50 ${
                    checked ? "bg-yellow-50/60" : ""
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleStudent(stu._id)}
                    className="h-4 w-4 rounded border-slate-300 text-yellow-500 focus:ring-yellow-400"
                  />
                  <span className="min-w-0 flex-1 truncate font-medium text-slate-800">
                    {stu.fullName}
                  </span>
                  <span className="hidden sm:inline truncate text-[11px] text-slate-400">
                    {stu.email}
                  </span>
                </label>
              );
            })
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <PortalTextArea
          label="Description (visible to teacher & students)"
          rows={2}
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
        />
        <PortalTextArea
          label="Internal Notes (admin & teacher only)"
          rows={2}
          value={form.notes}
          onChange={(e) => update("notes", e.target.value)}
        />
      </div>
    </form>
  );
}

export default function RecurringScheduleFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialSchedule = null,
  initialScope = "future",
  options = {},
  isSubmitting = false,
}) {
  const isEditing = Boolean(initialSchedule?._id);
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title={isEditing ? "Edit Recurring Schedule" : "Create Recurring Schedule"}
      subtitle="Automatically generates individual sessions with separate Zoom meeting IDs within your rolling future window."
      actions={
        <div className="flex flex-wrap items-center justify-end gap-2">
          <PortalButton variant="secondary" size="sm" onClick={onClose}>
            Cancel
          </PortalButton>
          <PortalButton
            type="submit"
            form="recurring-schedule-form"
            variant="primary"
            size="sm"
            icon={isEditing ? Save : Repeat}
            isLoading={isSubmitting}
          >
            {isEditing ? "Save Schedule" : "Create & Generate Sessions"}
          </PortalButton>
        </div>
      }
    >
      {isOpen && (
        <RecurringFormBody
          key={`${initialSchedule?._id || "new"}-${initialScope}`}
          schedule={initialSchedule}
          initialScope={initialScope}
          options={options}
          onSubmit={onSubmit}
          isEditing={isEditing}
        />
      )}
    </Modal>
  );
}
