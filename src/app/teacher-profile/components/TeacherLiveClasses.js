"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Video,
  Calendar,
  Plus,
  ExternalLink,
  Save,
} from "lucide-react";
import { toast } from "sonner";

import { useTeacherClasses } from "@/Hooks/useTeacherClasses";
import { useTeacherBatches } from "@/Hooks/useTeacherBatches";
import { useTeacherSessions } from "@/Hooks/useClassSessions";
import { useTeacherCreateClassLinkMutation } from "@/app/mutations/teacherMutations";
import { zonedLocalToUtcIso } from "@/Utils/formatSessionDate";
import { isSafeHttpMeetingUrl, mergeScheduleItems } from "@/Utils/mergeScheduleItems";
import Modal from "@/app/Components/ui/Modals";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalTextArea from "@/app/Components/portal-ui/PortalTextArea";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";

export default function TeacherLiveClasses() {
  const searchParams = useSearchParams();
  const initialBatchId = searchParams.get("batchId") || "all";

  const [selectedBatch, setSelectedBatch] = useState(initialBatchId);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);

  const { data: classes, isLoading: classesLoading } = useTeacherClasses();
  const { data: teacherSessionsData, isLoading: sessionsLoading } = useTeacherSessions({
    timeframe: "all",
    sort: "asc",
    limit: 50,
  });
  const { data: batches, isLoading: batchesLoading } = useTeacherBatches();

  const [form, setForm] = useState({
    batchId: "",
    title: "",
    meetingLink: "",
    meetingDate: "",
    durationMinutes: 60,
    description: "",
    platform: "zoom",
  });

  const createClassMutation = useTeacherCreateClassLinkMutation(() => {
    setScheduleModalOpen(false);
    setForm({
      batchId: "",
      title: "",
      meetingLink: "",
      meetingDate: "",
      durationMinutes: 60,
      description: "",
      platform: "zoom",
    });
  });

  if (classesLoading || sessionsLoading || batchesLoading) {
    return (
      <div className="space-y-4">
        <PortalSkeleton type="card" />
        <PortalSkeleton type="card" />
      </div>
    );
  }

  const safeBatches = batches || [];
  const allMerged = mergeScheduleItems(
    teacherSessionsData?.sessions || [],
    classes || []
  );

  const filteredClasses = allMerged.filter((cls) => {
    if (selectedBatch === "all") return true;
    return cls.batchId?.toString() === selectedBatch;
  });

  const handleOpenSchedule = () => {
    setForm((prev) => ({
      ...prev,
      batchId:
        selectedBatch !== "all"
          ? selectedBatch
          : safeBatches[0]?._id || "",
    }));
    setScheduleModalOpen(true);
  };

  const handleScheduleSubmit = async (e) => {
    e.preventDefault();
    if (!form.batchId) {
      toast.error("Please select a batch.");
      return;
    }
    if (!form.title.trim()) {
      toast.error("Please enter a class title.");
      return;
    }
    if (!form.meetingLink.trim()) {
      toast.error("Please enter the meeting link.");
      return;
    }
    if (!form.meetingDate) {
      toast.error("Please select a scheduled date and time.");
      return;
    }

    await createClassMutation.mutateAsync({
      batchId: form.batchId,
      data: {
        title: form.title.trim(),
        meetingLink: form.meetingLink.trim(),
        meetingDate:
          zonedLocalToUtcIso(form.meetingDate, "Asia/Kolkata") || form.meetingDate,
        durationMinutes: Number(form.durationMinutes) || 60,
        description: form.description.trim(),
        platform: form.platform,
      },
    });
  };

  return (
    <div className="space-y-5">
      <PortalPageHeader
        title="Live Classes"
        description="Launch upcoming online sessions and schedule new class links for your assigned batches."
        breadcrumbs={[
          { label: "Dashboard", href: "/teacher-profile/dashboard" },
          { label: "Live Classes" },
        ]}
        actions={
          safeBatches.length > 0 ? (
            <PortalButton
              variant="primary"
              size="sm"
              icon={Plus}
              onClick={handleOpenSchedule}
            >
              Schedule class
            </PortalButton>
          ) : null
        }
      />

      {safeBatches.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedBatch("all")}
            className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              selectedBatch === "all"
                ? "border-yellow-500/50 bg-yellow-400 font-semibold text-slate-950"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            All batches ({allMerged.length})
          </button>
          {safeBatches.map((b) => (
            <button
              key={b._id}
              type="button"
              onClick={() => setSelectedBatch(b._id)}
              className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedBatch === b._id
                  ? "border-yellow-500/50 bg-yellow-400 font-semibold text-slate-950"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
      )}

      {filteredClasses.length === 0 ? (
        <PortalCard>
          <PortalEmptyState
            icon={Video}
            title="No scheduled classes"
            description={
              safeBatches.length > 0
                ? "Schedule a new class link for this batch to get started."
                : "You need an assigned batch before scheduling live classes."
            }
            action={
              safeBatches.length > 0 ? (
                <PortalButton size="sm" icon={Plus} onClick={handleOpenSchedule}>
                  Schedule class
                </PortalButton>
              ) : null
            }
          />
        </PortalCard>
      ) : (
        <div className="space-y-3">
          {filteredClasses.map((cls) => {
            const canLaunch =
              cls.status !== "cancelled" &&
              cls.status !== "completed" &&
              isSafeHttpMeetingUrl(cls.meetingLink);
            return (
              <div
                key={cls.key}
                className="flex flex-col gap-4 rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] md:flex-row md:items-center md:justify-between"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-yellow-200 bg-yellow-50 text-yellow-700">
                    <Video className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="break-words text-sm sm:text-[15px] font-semibold text-slate-900">
                        {cls.title}
                      </h3>
                      {cls.source === "session" ? (
                        <PortalBadge variant="yellow" size="sm" dot={false}>
                          Session
                        </PortalBadge>
                      ) : cls.classNumber ? (
                        <span className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                          #{cls.classNumber}
                        </span>
                      ) : null}
                      <PortalBadge
                        variant={
                          cls.status === "live"
                            ? "active"
                            : cls.status || "scheduled"
                        }
                        size="sm"
                      >
                        {cls.status || "scheduled"}
                      </PortalBadge>
                    </div>

                    <p className="text-xs text-slate-500">
                      <span className="font-medium text-slate-700">
                        {cls.batchName || "Assigned batch"}
                      </span>{" "}
                      •{" "}
                      <span className="capitalize">
                        {cls.platform || "Zoom"}
                      </span>
                    </p>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-yellow-600" />
                      <span>{cls.displayDateTime}</span>
                      {cls.durationMinutes && (
                        <span className="text-slate-400">
                          ({cls.durationMinutes} min)
                        </span>
                      )}
                    </div>

                    {cls.description && (
                      <p className="mt-1.5 rounded-lg border border-slate-100 bg-slate-50/70 p-2.5 text-xs text-slate-600">
                        {cls.description}
                      </p>
                    )}
                  </div>
                </div>

                {canLaunch && (
                  <div className="shrink-0 border-t border-slate-100 pt-3 md:border-t-0 md:pt-0">
                    <a
                      href={cls.meetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 md:h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-yellow-500/40 bg-yellow-400 px-4 text-xs font-semibold text-slate-950 transition-colors hover:bg-yellow-300 md:w-auto"
                    >
                      Launch class
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={scheduleModalOpen}
        onClose={() => setScheduleModalOpen(false)}
        title="Schedule Live Class"
        subtitle="Create a new meeting link for one of your assigned batches."
      >
        <form onSubmit={handleScheduleSubmit} className="space-y-4">
          <PortalSelect
            label="Batch"
            value={form.batchId}
            onChange={(e) => setForm({ ...form, batchId: e.target.value })}
            required
          >
            <option value="">Choose a batch</option>
            {safeBatches.map((b) => (
              <option key={b._id} value={b._id}>
                {b.name} ({b.course?.title || "Course"})
              </option>
            ))}
          </PortalSelect>

          <PortalInput
            label="Session title"
            placeholder="e.g. French Grammar: Conjugation"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />

          <PortalInput
            label="Meeting link"
            placeholder="https://zoom.us/j/... or https://meet.google.com/..."
            value={form.meetingLink}
            onChange={(e) => setForm({ ...form, meetingLink: e.target.value })}
            required
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <PortalInput
              label="Date & time (IST)"
              type="datetime-local"
              value={form.meetingDate}
              onChange={(e) =>
                setForm({ ...form, meetingDate: e.target.value })
              }
              required
            />
            <PortalInput
              label="Duration (minutes)"
              type="number"
              min="15"
              max="240"
              value={form.durationMinutes}
              onChange={(e) =>
                setForm({ ...form, durationMinutes: e.target.value })
              }
            />
          </div>

          <PortalSelect
            label="Platform"
            value={form.platform}
            onChange={(e) => setForm({ ...form, platform: e.target.value })}
            options={[
              { label: "Zoom", value: "zoom" },
              { label: "Google Meet", value: "google-meet" },
              { label: "Microsoft Teams", value: "teams" },
              { label: "Custom", value: "custom" },
            ]}
          />

          <PortalTextArea
            label="Session notes (optional)"
            placeholder="Topics covered, prep materials, or homework..."
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <div className="flex flex-col-reverse items-stretch justify-end gap-2 border-t border-slate-100 pt-3 sm:flex-row sm:items-center">
            <PortalButton
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setScheduleModalOpen(false)}
            >
              Cancel
            </PortalButton>
            <PortalButton
              type="submit"
              variant="primary"
              size="sm"
              icon={Save}
              isLoading={createClassMutation.isPending}
              disabled={createClassMutation.isPending}
            >
              {createClassMutation.isPending
                ? "Scheduling..."
                : "Create live class"}
            </PortalButton>
          </div>
        </form>
      </Modal>
    </div>
  );
}
