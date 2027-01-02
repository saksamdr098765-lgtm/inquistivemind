"use client";

import { useMemo, useState } from "react";
import { Save, Users, Search } from "lucide-react";
import { toast } from "sonner";
import Modal from "@/app/Components/ui/Modals";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalTextArea from "@/app/Components/portal-ui/PortalTextArea";
import {
  SESSION_PLATFORMS,
  SESSION_TIMEZONES,
  toDatetimeLocalInTz,
  zonedLocalToUtcIso,
} from "@/Utils/formatSessionDate";

function buildInitialForm(session) {
  const tz = session?.timezone || "Asia/Kolkata";
  const defaultStart = new Date(Date.now() + 24 * 60 * 60 * 1000);
  defaultStart.setMinutes(0, 0, 0);

  return {
    title: session?.title || "",
    description: session?.description || "",
    notes: session?.notes || "",
    course: session?.course?._id || session?.course || "",
    batch: session?.batch?._id || session?.batch || "",
    teacher: session?.teacher?._id || session?.teacher || "",
    students: Array.isArray(session?.students)
      ? session.students.map((s) => (typeof s === "object" ? s._id : s))
      : [],
    timezone: tz,
    startLocal: toDatetimeLocalInTz(session?.startAt || defaultStart, tz),
    durationMinutes: session?.durationMinutes || 60,
    platform: session?.platform || "zoom",
    meetingLink: session?.meetingLink || "",
    rescheduleReason: "",
  };
}

function SessionFormBody({ initialSession, options, onSubmit, isEditing }) {
  const [form, setForm] = useState(() => buildInitialForm(initialSession));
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

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleBatchChange = (batchId) => {
    const found = batches.find((b) => b._id === batchId);
    setForm((prev) => ({
      ...prev,
      batch: batchId,
      course: found?.course ? String(found.course) : prev.course,
      platform:
        found?.meetingPlatform && found.meetingPlatform !== "other"
          ? found.meetingPlatform
          : prev.platform,
    }));
  };

  const handleLoadBatchStudents = () => {
    const found = batches.find((b) => b._id === form.batch);
    if (!found || !Array.isArray(found.students) || found.students.length === 0) {
      toast.info("This batch has no enrolled students to load.");
      return;
    }
    const batchStudentIds = found.students.map((id) => id.toString());
    const batchTrainerId = found.trainers?.[0]?.toString();
    setForm((prev) => ({
      ...prev,
      students: Array.from(new Set([...prev.students, ...batchStudentIds])),
      teacher: prev.teacher || batchTrainerId || "",
    }));
    toast.success(`Loaded ${batchStudentIds.length} student(s) from ${found.name}.`);
  };

  const toggleStudent = (id) => {
    setForm((prev) => ({
      ...prev,
      students: prev.students.includes(id)
        ? prev.students.filter((sid) => sid !== id)
        : [...prev.students, id],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error("Please enter a session title.");
      return;
    }
    if (!form.teacher) {
      toast.error("Please assign a teacher.");
      return;
    }
    if (!form.startLocal) {
      toast.error("Please select a start date and time.");
      return;
    }
    const startAtIso = zonedLocalToUtcIso(form.startLocal, form.timezone);
    if (!startAtIso) {
      toast.error("Invalid start date or time.");
      return;
    }
    const durationNum = Number(form.durationMinutes);
    if (!Number.isInteger(durationNum) || durationNum < 15 || durationNum > 480) {
      toast.error("Duration must be a whole number between 15 and 480 minutes.");
      return;
    }

    onSubmit({
      title: form.title.trim(),
      description: form.description.trim(),
      notes: form.notes.trim(),
      course: form.course || null,
      batch: form.batch || null,
      teacher: form.teacher,
      students: form.students,
      startAt: startAtIso,
      durationMinutes: durationNum,
      timezone: form.timezone,
      platform: form.platform,
      meetingLink: form.meetingLink.trim(),
      ...(isEditing && form.rescheduleReason.trim()
        ? { rescheduleReason: form.rescheduleReason.trim() }
        : {}),
    });
  };

  return (
    <form
      id="session-form-modal"
      onSubmit={handleSubmit}
      className="space-y-5 p-4 sm:p-6 overflow-y-auto"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <PortalInput
          label="Session Title"
          name="title"
          required
          placeholder="e.g. French A1 — Speaking Practice"
          value={form.title}
          onChange={(e) => updateField("title", e.target.value)}
          containerClassName="sm:col-span-2"
        />

        <PortalSelect
          label="Course (optional)"
          name="course"
          value={form.course}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, course: e.target.value, batch: "" }))
          }
        >
          <option value="">No course / Custom session</option>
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
            onChange={(e) => handleBatchChange(e.target.value)}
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
              onClick={handleLoadBatchStudents}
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
          onChange={(e) => updateField("teacher", e.target.value)}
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
          onChange={(e) => updateField("platform", e.target.value)}
          options={SESSION_PLATFORMS}
        />

        <PortalInput
          label="Start Date & Time"
          name="startLocal"
          type="datetime-local"
          required
          value={form.startLocal}
          onChange={(e) => updateField("startLocal", e.target.value)}
        />

        <PortalInput
          label="Duration (minutes)"
          name="durationMinutes"
          type="number"
          min={15}
          max={480}
          step={5}
          required
          value={form.durationMinutes}
          onChange={(e) => updateField("durationMinutes", e.target.value)}
        />

        <PortalSelect
          label="Timezone"
          name="timezone"
          required
          value={form.timezone}
          onChange={(e) => updateField("timezone", e.target.value)}
          options={SESSION_TIMEZONES}
          helperText="Start and end times are stored in UTC and displayed in this timezone."
        />

        <PortalInput
          label="Meeting Link (optional)"
          name="meetingLink"
          type="url"
          placeholder={form.platform === "zoom" ? "Auto-created if left blank" : "https://..."}
          value={form.meetingLink}
          onChange={(e) => updateField("meetingLink", e.target.value)}
          helperText={
            form.platform === "zoom"
              ? "Optional — leave blank to auto-create a Zoom meeting link."
              : "Optional — paste your meeting link (http or https)."
          }
        />
      </div>

      <div className="space-y-2 rounded-xl border border-slate-200/90 bg-slate-50/50 p-3.5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <label className="text-xs font-semibold text-slate-800">
            Assigned Students ({form.students.length} selected)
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

        <div className="max-h-44 overflow-y-auto rounded-lg border border-slate-200/80 bg-white divide-y divide-slate-100">
          {filteredStudents.length === 0 ? (
            <p className="p-3 text-xs text-slate-500">No matching students found.</p>
          ) : (
            filteredStudents.map((stu) => {
              const checked = form.students.includes(stu._id);
              return (
                <label
                  key={stu._id}
                  className={`flex items-center gap-2.5 px-3 py-2 text-xs cursor-pointer transition-colors hover:bg-slate-50 ${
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
          label="Session Description (visible to teacher & students)"
          name="description"
          rows={3}
          placeholder="Topics to cover, pre-reading instructions..."
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
        />
        <PortalTextArea
          label="Internal Agenda / Notes (admin & teacher only)"
          name="notes"
          rows={3}
          placeholder="Optional coordinator notes..."
          value={form.notes}
          onChange={(e) => updateField("notes", e.target.value)}
        />
      </div>

      {isEditing && (
        <PortalInput
          label="Reason for Schedule Change (optional)"
          name="rescheduleReason"
          placeholder="Recorded in reschedule history if time/timezone changes"
          value={form.rescheduleReason}
          onChange={(e) => updateField("rescheduleReason", e.target.value)}
        />
      )}
    </form>
  );
}

export default function SessionFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialSession = null,
  options = {},
  isSubmitting = false,
}) {
  const isEditing = Boolean(initialSession?._id);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title={isEditing ? "Edit Class Session" : "Create New Class Session"}
      subtitle="Configure schedule, timezone, instructor, batch, and assigned students. Overlapping schedules are automatically blocked."
      actions={
        <div className="flex flex-wrap items-center justify-end gap-2">
          <PortalButton variant="secondary" size="sm" onClick={onClose}>
            Cancel
          </PortalButton>
          <PortalButton
            type="submit"
            form="session-form-modal"
            variant="primary"
            size="sm"
            icon={Save}
            isLoading={isSubmitting}
          >
            {isEditing ? "Save Changes" : "Schedule Session"}
          </PortalButton>
        </div>
      }
    >
      {isOpen && (
        <SessionFormBody
          key={initialSession?._id || "new"}
          initialSession={initialSession}
          options={options}
          onSubmit={onSubmit}
          isEditing={isEditing}
        />
      )}
    </Modal>
  );
}
