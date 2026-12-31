"use client";

import { useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import {
  BookOpen,
  Link2,
  Megaphone,
  Plus,
  Trash2,
  ExternalLink,
  FileText,
  Loader2,
  Video,
  Pin,
  ArrowLeft,
  Pencil,
} from "lucide-react";

import { useAdminGetAllNotes } from "@/Hooks/useAdminGetNotes";
import { usedeleteNotesMutation } from "@/app/mutations/notesMutation";
import { useAdminGetAllLinks } from "@/Hooks/useAdminGetClassLinks";
import { formatISTDateTime } from "@/Utils/formatDate";
import { useDeleteClassLinkMutation } from "@/app/mutations/classLinkMutation";
import capitalizeFirstLetter from "@/Utils/captilizeFirstLetter";
import { useAdminGetBatche } from "@/Hooks/useAdminGetBatch";
import { useAnnouncementByBatchId } from "@/Hooks/useAnnouncementByBatchId";
import { useDeleteAnnouncementtMutation } from "@/app/mutations/AnnouncementMutation";

import Modal from "@/app/Components/ui/Modals";
import PdfViewer from "@/Utils/pdfViewer";
import { NotesSkeleton } from "@/app/Skeletons/NotesSkeleton";
import { AnnouncementsSkeleton } from "@/app/Skeletons/AnnouncementSkeleton";
import { ClassLinksSkeleton } from "@/app/Skeletons/ClassesSkeleton";
import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalStatCard from "@/app/Components/portal-ui/PortalStatCard";
import PortalTabs from "@/app/Components/portal-ui/PortalTabs";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";

export default function BatchDetailsPage() {
  const params = useParams();
  const slug = params?.slug;
  const searchParams = useSearchParams();
  const batchId = searchParams.get("batchId");
  const [activeTab, setActiveTab] = useState("notes");
  const [pdfOpen, setPdfOpen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState("");

  const { data: notes, isLoading: notesLoading } = useAdminGetAllNotes(
    batchId,
    activeTab
  );
  const { data: classLinks, isLoading: classLoading } = useAdminGetAllLinks(
    batchId,
    activeTab
  );
  const { data: batch, isLoading: batchLoading } = useAdminGetBatche(batchId);
  const { data: announcements, isLoading: annoucementLoading } =
    useAnnouncementByBatchId(batchId, activeTab);

  const router = useRouter();
  const deleteNoteMutation = usedeleteNotesMutation();
  const deleteClassLinkMutation = useDeleteClassLinkMutation();
  const deleteAnnoucementMutation = useDeleteAnnouncementtMutation();

  if (batchLoading) return <PortalSkeleton type="profile" />;

  const safeNotes = notes || [];
  const safeLinks = classLinks || [];
  const safeAnnouncements = announcements || [];

  const tabs = [
    { id: "notes", label: "Notes", icon: BookOpen, count: safeNotes.length },
    { id: "links", label: "Class Links", icon: Link2, count: safeLinks.length },
    {
      id: "announcements",
      label: "Updates",
      icon: Megaphone,
      count: safeAnnouncements.length,
    },
  ];

  return (
    <div className="space-y-5 pb-10">
      <PortalPageHeader
        title={batch?.name || "Batch Details"}
        description={
          batch?.description ||
          "Manage study notes, online class links, and announcements for this batch."
        }
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Courses", href: "/admin-panel/courses" },
          {
            label: "Batches",
            href: slug ? `/admin-panel/batches/${slug}` : "/admin-panel/courses",
          },
          { label: batch?.name || "Details" },
        ]}
        meta={
          batch?.status ? (
            <PortalBadge variant={batch.status} size="sm">
              {capitalizeFirstLetter(batch.status)}
            </PortalBadge>
          ) : null
        }
        actions={
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            {slug && (
              <PortalButton
                variant="outline"
                size="sm"
                icon={ArrowLeft}
                onClick={() => router.push(`/admin-panel/batches/${slug}`)}
                className="flex-1 sm:flex-none"
              >
                Batches
              </PortalButton>
            )}
            {slug && batchId && (
              <PortalButton
                variant="primary"
                size="sm"
                icon={Pencil}
                onClick={() =>
                  router.push(
                    `/admin-panel/batches/${slug}/edit-batch?batchId=${batchId}`
                  )
                }
                className="flex-1 sm:flex-none"
              >
                Edit batch
              </PortalButton>
            )}
          </div>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <PortalStatCard
          title="Notes"
          value={safeNotes.length}
          icon={<BookOpen className="h-4 w-4" />}
          colorScheme="blue"
        />
        <PortalStatCard
          title="Class links"
          value={safeLinks.length}
          icon={<Link2 className="h-4 w-4" />}
          colorScheme="yellow"
        />
        <PortalStatCard
          title="Announcements"
          value={safeAnnouncements.length}
          icon={<Megaphone className="h-4 w-4" />}
          colorScheme="slate"
        />
      </div>

      {/* Tabs */}
      <PortalTabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* NOTES TAB */}
      {activeTab === "notes" &&
        (notesLoading ? (
          <NotesSkeleton />
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Study notes
                </h2>
                <p className="text-xs text-slate-500">
                  Upload and manage PDF materials for this batch.
                </p>
              </div>
              <PortalButton
                size="sm"
                icon={Plus}
                onClick={() =>
                  router.push(`/admin-panel/add-notes?batchId=${batchId}`)
                }
              >
                Add note
              </PortalButton>
            </div>

            {safeNotes.length === 0 ? (
              <div className="rounded-xl border border-slate-200/80 bg-white">
                <PortalEmptyState
                  icon={FileText}
                  title="No notes uploaded yet"
                  description="Upload study materials for students in this batch."
                  actionText="Add first note"
                  onAction={() =>
                    router.push(`/admin-panel/add-notes?batchId=${batchId}`)
                  }
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {safeNotes.map((note) => (
                  <div
                    key={note._id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1 space-y-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded-md border border-yellow-200 bg-yellow-50 px-2 py-0.5 text-[11px] font-medium text-yellow-900">
                              Note #{note?.noteNumber || "-"}
                            </span>
                            <PortalBadge
                              variant={
                                note?.visibility === "public"
                                  ? "active"
                                  : "closed"
                              }
                              size="sm"
                            >
                              {note?.visibility || "private"}
                            </PortalBadge>
                          </div>
                          <h3 className="break-words text-sm sm:text-[15px] font-semibold text-slate-900">
                            {note?.title}
                          </h3>
                          <p className="line-clamp-3 text-xs leading-relaxed text-slate-500">
                            {note?.description || "No description available."}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => deleteNoteMutation.mutate(note._id)}
                          disabled={deleteNoteMutation.isPending}
                          aria-label={`Delete note ${note?.title}`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50 cursor-pointer"
                        >
                          {deleteNoteMutation.isPending &&
                          deleteNoteMutation.variables === note._id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2.5">
                        <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-2.5">
                          <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                            Type
                          </p>
                          <p className="mt-0.5 text-xs font-semibold uppercase text-slate-800">
                            {note?.type || "—"}
                          </p>
                        </div>
                        <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-2.5">
                          <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                            Size
                          </p>
                          <p className="mt-0.5 text-xs font-semibold tabular-nums text-slate-800">
                            {note?.file?.size
                              ? `${(note.file.size / 1024 / 1024).toFixed(2)} MB`
                              : "—"}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-col gap-3 rounded-lg border border-slate-200/70 bg-slate-50/70 p-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600">
                          <FileText className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-slate-800">
                            {note?.file?.originalName || "Attachment"}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            {new Date(note.createdAt).toLocaleDateString("en-IN")}
                          </p>
                        </div>
                      </div>

                      <PortalButton
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setPdfUrl(note?.file?.url);
                          setPdfOpen(true);
                        }}
                        className="w-full sm:w-auto"
                      >
                        View PDF
                      </PortalButton>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

      {/* CLASS LINKS TAB */}
      {activeTab === "links" &&
        (classLoading ? (
          <ClassLinksSkeleton />
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Class links
                </h2>
                <p className="text-xs text-slate-500">
                  Manage live session links and recordings for this batch.
                </p>
              </div>
              <PortalButton
                size="sm"
                icon={Plus}
                onClick={() =>
                  router.push(`/admin-panel/add-classLink?batchId=${batchId}`)
                }
              >
                Add link
              </PortalButton>
            </div>

            {safeLinks.length === 0 ? (
              <div className="rounded-xl border border-slate-200/80 bg-white">
                <PortalEmptyState
                  icon={Link2}
                  title="No class links yet"
                  description="Schedule your first online class link for this batch."
                  actionText="Add link"
                  onAction={() =>
                    router.push(`/admin-panel/add-classLink?batchId=${batchId}`)
                  }
                />
              </div>
            ) : (
              <div className="space-y-3">
                {safeLinks.map((link) => (
                  <div
                    key={link._id}
                    className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md border border-yellow-200 bg-yellow-50 px-2 py-0.5 text-[11px] font-medium text-yellow-900">
                            Class #{link.classNumber || "-"}
                          </span>
                          <PortalBadge variant={link.status} size="sm">
                            {link.status}
                          </PortalBadge>
                        </div>
                        <h3 className="mt-2 break-words text-sm sm:text-base font-semibold text-slate-900">
                          {link.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                          {link.description || "No description provided."}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => deleteClassLinkMutation.mutate(link._id)}
                        disabled={deleteClassLinkMutation.isPending}
                        aria-label={`Delete class link ${link.title}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50 cursor-pointer"
                      >
                        {deleteClassLinkMutation.isPending &&
                        deleteClassLinkMutation.variables === link._id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-2.5">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                          Date &amp; time
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-slate-800">
                          {formatISTDateTime(link.meetingDate)}
                        </p>
                      </div>
                      <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-2.5">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                          Platform
                        </p>
                        <p className="mt-0.5 text-xs font-medium capitalize text-slate-800">
                          {link.platform || "—"}
                        </p>
                      </div>
                      <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-2.5">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                          Duration
                        </p>
                        <p className="mt-0.5 text-xs font-medium tabular-nums text-slate-800">
                          {link.durationMinutes} min
                        </p>
                      </div>
                      <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-2.5">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                          Status
                        </p>
                        <p className="mt-0.5 text-xs font-medium capitalize text-slate-800">
                          {link.status || "scheduled"}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-3.5 sm:flex-row">
                      <a
                        href={link.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-yellow-500/40 bg-yellow-400 px-3 text-xs font-semibold text-slate-950 transition-colors hover:bg-yellow-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Join meeting
                      </a>
                      {link.recordingUrl && (
                        <a
                          href={link.recordingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
                        >
                          <Video className="h-3.5 w-3.5 text-slate-400" />
                          View recording
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

      {/* ANNOUNCEMENTS TAB */}
      {activeTab === "announcements" &&
        (annoucementLoading ? (
          <AnnouncementsSkeleton />
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Announcements
                </h2>
                <p className="text-xs text-slate-500">
                  Notices, updates, and reminders sent to this batch.
                </p>
              </div>
              <PortalButton
                size="sm"
                icon={Plus}
                onClick={() =>
                  router.push(
                    `/admin-panel/add-announcement?batchId=${batchId}`
                  )
                }
              >
                Add announcement
              </PortalButton>
            </div>

            {safeAnnouncements.length === 0 ? (
              <div className="rounded-xl border border-slate-200/80 bg-white">
                <PortalEmptyState
                  icon={Megaphone}
                  title="No announcements yet"
                  description="Post an announcement to notify students in this batch."
                  actionText="Add announcement"
                  onAction={() =>
                    router.push(
                      `/admin-panel/add-announcement?batchId=${batchId}`
                    )
                  }
                />
              </div>
            ) : (
              <div className="space-y-3">
                {safeAnnouncements.map((announcement) => (
                  <div
                    key={announcement._id}
                    className="relative overflow-hidden rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                  >
                    {announcement?.pinned && (
                      <div className="absolute left-0 top-0 h-full w-1 bg-yellow-400" />
                    )}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 flex-1 gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-yellow-200 bg-yellow-50 text-yellow-700">
                          <Megaphone className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {announcement?.pinned && (
                              <span className="inline-flex items-center gap-1 rounded-md border border-yellow-200 bg-yellow-50 px-2 py-0.5 text-[10px] font-semibold text-yellow-900">
                                <Pin className="h-2.5 w-2.5" />
                                Pinned
                              </span>
                            )}
                            <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-medium capitalize text-slate-600">
                              {announcement?.type || "update"}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              {formatISTDateTime(announcement?.createdAt)}
                            </span>
                          </div>
                          <h3 className="break-words text-sm sm:text-[15px] font-semibold text-slate-900">
                            {announcement?.title}
                          </h3>
                          <p className="whitespace-pre-wrap break-words text-xs sm:text-[13px] leading-relaxed text-slate-600">
                            {announcement?.message}
                          </p>
                          <p className="pt-1 text-[11px] text-slate-400">
                            Posted by{" "}
                            <span className="font-medium text-slate-600">
                              {announcement?.createdBy?.fullName || "Admin"}
                            </span>
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          deleteAnnoucementMutation.mutate(announcement._id)
                        }
                        disabled={deleteAnnoucementMutation.isPending}
                        aria-label={`Delete announcement ${announcement?.title}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50 cursor-pointer"
                      >
                        {deleteAnnoucementMutation.isPending &&
                        deleteAnnoucementMutation.variables ===
                          announcement._id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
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
