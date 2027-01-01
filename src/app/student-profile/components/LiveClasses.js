"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  User,
  FileText,
  Megaphone,
  Video,
  ExternalLink,
  BookOpen,
  Link2,
  Pin,
} from "lucide-react";

import { useGetStudentBatches } from "@/Hooks/useGetStudentBatches";
import { useGetStudentClassLInks } from "@/Hooks/useGetStudentClassLinks";
import { useGetStudentNotes } from "@/Hooks/useGetStudentNotes";
import { useGetStudentBatchById } from "@/Hooks/useGetStudentBatchById";
import { useAnnouncementByBatchId } from "@/Hooks/useAnnouncementByBatchId";
import { useStudentSessions } from "@/Hooks/useClassSessions";
import capitalizeFirstLetter from "@/Utils/captilizeFirstLetter";
import { formatISTDateTime } from "@/Utils/formatDate";
import { isSafeHttpMeetingUrl, mergeScheduleItems } from "@/Utils/mergeScheduleItems";
import PdfViewer from "@/Utils/pdfViewer";

import Modal from "@/app/Components/ui/Modals";
import { NotesSkeleton } from "@/app/Skeletons/NotesSkeleton";
import { ClassLinksSkeleton } from "@/app/Skeletons/ClassesSkeleton";
import { AnnouncementsSkeleton } from "@/app/Skeletons/AnnouncementSkeleton";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalTabs from "@/app/Components/portal-ui/PortalTabs";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";

export default function LiveClasses() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState("notes");
  const queryBatchId = searchParams.get("batchId");

  const { data: batches, isLoading: batchesLoading } = useGetStudentBatches();
  const safeBatches = batches || [];
  const batchId = queryBatchId || safeBatches[0]?._id || null;

  const { data: classLinks, isLoading: classLoading } =
    useGetStudentClassLInks(batchId, activeTab);
  const { data: batchSessionsData, isLoading: sessionsLoading } =
    useStudentSessions({ timeframe: "all", sort: "asc", limit: 50 });
  const { data: notes, isLoading: notesLoading } = useGetStudentNotes(
    batchId,
    activeTab
  );
  const { data: batch, isLoading: batchLoading } =
    useGetStudentBatchById(batchId);
  const { data: announcements, isLoading: annoucementLoading } =
    useAnnouncementByBatchId(batchId, activeTab);

  const [pdfOpen, setPdfOpen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState("");

  if (batchesLoading || (batchId && batchLoading)) {
    return (
      <div className="space-y-4">
        <PortalSkeleton type="card" />
        <PortalSkeleton type="card" />
      </div>
    );
  }

  if (!batchId) {
    return (
      <div className="space-y-5">
        <PortalPageHeader
          title="Batch Room"
          description="Access study notes, live class meeting links, and batch announcements."
          breadcrumbs={[
            { label: "Dashboard", href: "/student-profile/dashboard" },
            { label: "Batch Room" },
          ]}
        />
        <PortalCard>
          <PortalEmptyState
            icon={BookOpen}
            title="No batch assigned yet"
            description="Once you are enrolled in a batch, your notes, live class links, and updates will appear here."
            actionText="View my batches"
            onAction={() => router.push("/student-profile/batches")}
          />
        </PortalCard>
      </div>
    );
  }

  const safeNotes = notes || [];
  const safeLinks = classLinks || [];
  const safeAnnouncements = announcements || [];
  const visibleSessions = (batchSessionsData?.sessions || []).filter((s) => {
    const sBatchId = s.batch?._id || s.batch || null;
    return !sBatchId || String(sBatchId) === String(batchId);
  });
  const mergedLinks = mergeScheduleItems(visibleSessions, safeLinks);

  const tabs = [
    { id: "notes", label: "Class Notes", icon: BookOpen, count: safeNotes.length },
    { id: "links", label: "Class Links", icon: Link2, count: mergedLinks.length },
    {
      id: "announcements",
      label: "Updates",
      icon: Megaphone,
      count: safeAnnouncements.length,
    },
  ];

  const trainerNames = batch?.trainers
    ?.map((t) => capitalizeFirstLetter(t.fullName))
    .join(", ");

  return (
    <div className="space-y-5 pb-10">
      <PortalPageHeader
        title={batch?.name || "Batch Room"}
        description={
          batch?.course?.title ||
          "Study notes, live class links, and updates for your batch."
        }
        breadcrumbs={[
          { label: "Dashboard", href: "/student-profile/dashboard" },
          { label: "My Batches", href: "/student-profile/batches" },
          { label: batch?.name || "Batch Room" },
        ]}
        meta={
          batch?.status ? (
            <PortalBadge variant={batch.status} size="sm">
              {batch.status}
            </PortalBadge>
          ) : null
        }
        actions={
          safeBatches.length > 1 ? (
            <div className="w-full sm:w-56">
              <PortalSelect
                aria-label="Switch batch"
                value={batchId}
                onChange={(e) =>
                  router.push(
                    `/student-profile/classes?batchId=${e.target.value}`
                  )
                }
              >
                {safeBatches.map((b) => (
                  <option key={b._id} value={b._id}>
                    {b.name}
                  </option>
                ))}
              </PortalSelect>
            </div>
          ) : null
        }
      />

      {/* Compact Batch Info Strip */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-xs text-slate-600 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <span className="inline-flex items-center gap-1.5">
          <User className="h-3.5 w-3.5 text-yellow-600" />
          <span className="text-slate-400">Trainer:</span>
          <span className="font-medium text-slate-800">
            {trainerNames || "Not assigned"}
          </span>
        </span>
        {batch?.meetingPlatform && (
          <span className="inline-flex items-center gap-1.5 capitalize">
            <Video className="h-3.5 w-3.5 text-yellow-600" />
            <span className="text-slate-400">Platform:</span>
            <span className="font-medium text-slate-800">
              {batch.meetingPlatform}
            </span>
          </span>
        )}
        {batch?.schedule?.days?.length > 0 && (
          <span className="text-slate-500">
            {batch.schedule.days.join(", ")}
            {batch.schedule.startTime ? ` • ${batch.schedule.startTime}` : ""}
          </span>
        )}
      </div>

      {/* Tabs */}
      <PortalTabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* NOTES TAB */}
      {activeTab === "notes" &&
        (notesLoading ? (
          <NotesSkeleton />
        ) : (
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-slate-900">
              Study materials &amp; notes
            </h2>

            {safeNotes.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {safeNotes.map((note) => (
                  <PortalCard key={note._id} padding="p-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-md border border-yellow-200 bg-yellow-50 px-2 py-0.5 text-[11px] font-medium text-yellow-900">
                          Note #{note?.noteNumber || "-"}
                        </span>
                        <PortalBadge
                          variant={
                            note?.visibility === "public" ? "active" : "closed"
                          }
                          size="sm"
                        >
                          {note?.visibility || "private"}
                        </PortalBadge>
                      </div>
                      <h3 className="text-sm sm:text-[15px] font-semibold text-slate-900">
                        {note?.title}
                      </h3>
                      {note?.description && (
                        <p className="line-clamp-2 text-xs leading-relaxed text-slate-500">
                          {note.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex flex-col gap-3 rounded-lg border border-slate-200/70 bg-slate-50/70 p-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600">
                          <FileText className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-slate-800">
                            {note?.file?.originalName || "Class document"}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            {new Date(note.createdAt).toLocaleDateString("en-IN")}
                          </p>
                        </div>
                      </div>

                      <PortalButton
                        size="sm"
                        variant="primary"
                        onClick={() => {
                          setPdfUrl(note?.file?.url);
                          setPdfOpen(true);
                        }}
                        className="w-full sm:w-auto"
                      >
                        View PDF
                      </PortalButton>
                    </div>
                  </PortalCard>
                ))}
              </div>
            ) : (
              <PortalCard>
                <PortalEmptyState
                  icon={BookOpen}
                  title="No notes uploaded yet"
                  description="Your instructor hasn't uploaded notes for this batch yet."
                />
              </PortalCard>
            )}
          </div>
        ))}

      {/* CLASS LINKS TAB */}
      {activeTab === "links" &&
        (classLoading || sessionsLoading ? (
          <ClassLinksSkeleton />
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-900">
                Live meeting links &amp; sessions
              </h2>
              <Link
                href="/student-profile/sessions"
                className="text-xs font-medium text-yellow-700 hover:text-yellow-800 hover:underline"
              >
                Open My Sessions →
              </Link>
            </div>

            {mergedLinks.length > 0 ? (
              <div className="space-y-3">
                {mergedLinks.map((item) => {
                  const canJoin =
                    item.status !== "cancelled" &&
                    item.status !== "completed" &&
                    isSafeHttpMeetingUrl(item.meetingLink);
                  const hasRecording = isSafeHttpMeetingUrl(item.recordingUrl);
                  return (
                    <PortalCard key={item.key} padding="p-4">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded-md border border-yellow-200 bg-yellow-50 px-2 py-0.5 text-[11px] font-medium text-yellow-900">
                              {item.source === "session"
                                ? item.batchId
                                  ? "Session"
                                  : "Direct Session"
                                : `Class #${item.classNumber || "-"}`}
                            </span>
                            <PortalBadge variant={item.status} size="sm">
                              {item.status}
                            </PortalBadge>
                            {item.rescheduled && item.status === "scheduled" && (
                              <PortalBadge variant="yellow" size="sm" dot={false}>
                                Rescheduled
                              </PortalBadge>
                            )}
                          </div>
                          <h3 className="break-words text-sm sm:text-[15px] font-semibold text-slate-900">
                            {item.title}
                          </h3>
                          <p className="text-xs text-slate-500">
                            {item.displayDateTime} • {item.durationMinutes} min
                          </p>
                        </div>

                        <div className="flex flex-col gap-2 sm:flex-row sm:shrink-0">
                          {canJoin && (
                            <a
                              href={item.meetingLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-10 sm:h-9 items-center justify-center gap-1.5 rounded-lg border border-yellow-500/40 bg-yellow-400 px-4 text-xs font-semibold text-slate-950 transition-colors hover:bg-yellow-300"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              Join live
                            </a>
                          )}
                          {hasRecording && (
                            <a
                              href={item.recordingUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-10 sm:h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
                            >
                              <Video className="h-3.5 w-3.5 text-slate-400" />
                              Recording
                            </a>
                          )}
                        </div>
                      </div>
                    </PortalCard>
                  );
                })}
              </div>
            ) : (
              <PortalCard>
                <PortalEmptyState
                  icon={Video}
                  title="No class links available"
                  description="No live meeting links or sessions have been scheduled for this batch yet."
                />
              </PortalCard>
            )}
          </div>
        ))}

      {/* ANNOUNCEMENTS TAB */}
      {activeTab === "announcements" &&
        (annoucementLoading ? (
          <AnnouncementsSkeleton />
        ) : (
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-slate-900">
              Batch announcements &amp; updates
            </h2>

            {safeAnnouncements.length > 0 ? (
              <div className="space-y-3">
                {safeAnnouncements.map((announcement) => (
                  <PortalCard key={announcement._id} padding="p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-yellow-200 bg-yellow-50 text-yellow-700">
                        <Megaphone className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                          {announcement?.pinned && (
                            <span className="inline-flex items-center gap-1 rounded-md border border-yellow-200 bg-yellow-50 px-2 py-0.5 text-[10px] font-semibold text-yellow-900">
                              <Pin className="h-2.5 w-2.5" />
                              Pinned
                            </span>
                          )}
                          <span>{formatISTDateTime(announcement?.createdAt)}</span>
                        </div>
                        <h3 className="break-words text-sm sm:text-[15px] font-semibold text-slate-900">
                          {announcement?.title}
                        </h3>
                        <p className="whitespace-pre-wrap break-words text-xs leading-relaxed text-slate-600">
                          {announcement?.message}
                        </p>
                      </div>
                    </div>
                  </PortalCard>
                ))}
              </div>
            ) : (
              <PortalCard>
                <PortalEmptyState
                  icon={Megaphone}
                  title="No batch announcements"
                  description="No announcements have been posted for this batch yet."
                />
              </PortalCard>
            )}
          </div>
        ))}

      <Modal
        isOpen={pdfOpen}
        onClose={() => setPdfOpen(false)}
        title="Document Viewer"
        size="xl"
      >
        <PdfViewer url={pdfUrl} />
      </Modal>
    </div>
  );
}
