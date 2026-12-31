"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  Handshake,
  ExternalLink,
  Loader2,
  Target,
  Trash2,
  ArrowUpRight,
} from "lucide-react";
import { useAdminMatchingCandidates } from "@/Hooks/useAdminMatching";
import {
  useAdminUpdateRequirementStatusMutation,
  useAdminAddRequirementNoteMutation,
  useAdminShortlistCandidateMutation,
  useAdminRecommendCandidateMutation,
  useAdminDeleteStudentRequirementMutation,
} from "@/app/mutations/AdminMutations";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import DeleteConfirmModal from "@/app/Components/portal-ui/DeleteConfirmModal";

const STATUS_OPTIONS = [
  "open",
  "matched",
  "contacted",
  "converted",
  "closed",
  "cancelled",
];

export default function StudentRequirementDetailView({
  requirement,
  onRequirementUpdated,
  onRequirementDeleted,
  isModal = false,
}) {
  const router = useRouter();
  const [req, setReq] = useState(requirement);
  const [newNote, setNewNote] = useState("");
  const [pendingStatus, setPendingStatus] = useState(null);
  const [pendingCandidateAction, setPendingCandidateAction] = useState({
    id: null,
    type: null,
  });

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const deleteReqMutation = useAdminDeleteStudentRequirementMutation(() => {
    setIsDeleteOpen(false);
    if (onRequirementDeleted) {
      onRequirementDeleted();
    } else {
      router.push("/admin-panel/student-requirements");
    }
  });

  const {
    data: matchData,
    isLoading: matchLoading,
    refetch: refetchMatches,
  } = useAdminMatchingCandidates(req?._id);

  const matchedCandidates = matchData?.candidates || [];

  const updateStatusMutation = useAdminUpdateRequirementStatusMutation(
    req?._id,
    (res) => {
      const updated = {
        ...req,
        status: res.requirement.status,
        adminNotes: res.requirement.adminNotes,
      };
      setReq(updated);
      if (onRequirementUpdated) onRequirementUpdated(updated);
    }
  );

  const addNoteMutation = useAdminAddRequirementNoteMutation(req?._id, (res) => {
    const updated = {
      ...req,
      adminNotes: res.adminNotes,
    };
    setReq(updated);
    if (onRequirementUpdated) onRequirementUpdated(updated);
    setNewNote("");
  });

  const shortlistMutation = useAdminShortlistCandidateMutation(() => {
    refetchMatches();
  });

  const recommendMutation = useAdminRecommendCandidateMutation(() => {
    refetchMatches();
  });

  const handleStatusChange = (newStatus) => {
    setPendingStatus(newStatus);
    updateStatusMutation.mutate(
      {
        status: newStatus,
        note: `Status updated to ${newStatus}`,
      },
      {
        onSettled: () => setPendingStatus(null),
      }
    );
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    addNoteMutation.mutate({ note: newNote.trim() });
  };

  const handleShortlist = (cand) => {
    if (!req?._id) return;
    setPendingCandidateAction({ id: cand.teacherId, type: "shortlist" });
    shortlistMutation.mutate(
      {
        requirementId: req._id,
        teacherId: cand.teacherId,
        score: cand.score,
        reasons: cand.reasons,
      },
      {
        onSettled: () => setPendingCandidateAction({ id: null, type: null }),
      }
    );
  };

  const handleRecommend = (cand) => {
    if (!req?._id) return;
    setPendingCandidateAction({ id: cand.teacherId, type: "recommend" });
    recommendMutation.mutate(
      {
        requirementId: req._id,
        teacherId: cand.teacherId,
        score: cand.score,
        reasons: cand.reasons,
      },
      {
        onSettled: () => setPendingCandidateAction({ id: null, type: null }),
      }
    );
  };

  if (!req) return null;

  return (
    <div className="space-y-5">
      {/* Header identity block */}
      <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 flex-1 items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-yellow-200 bg-yellow-50 text-base font-semibold text-yellow-900">
              {req.name?.charAt(0)?.toUpperCase() || "S"}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="truncate text-base font-semibold text-slate-900">
                  {req.name}
                </h3>
                <span className="shrink-0 rounded-md border border-yellow-200 bg-yellow-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-yellow-900">
                  {req.referenceCode}
                </span>
                <PortalBadge variant={req.status} size="sm">
                  {req.status}
                </PortalBadge>
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                {req.email && (
                  <a
                    href={`mailto:${req.email}`}
                    className="inline-flex min-w-0 items-center gap-1.5 font-medium text-slate-700 hover:text-yellow-700"
                    title={req.email}
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="truncate max-w-[220px]">{req.email}</span>
                  </a>
                )}
                {req.phone && (
                  <a
                    href={`tel:${req.phone}`}
                    className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-yellow-700 whitespace-nowrap"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span>{req.phone}</span>
                  </a>
                )}
                {req.city && (
                  <span className="inline-flex items-center gap-1 text-slate-500 whitespace-nowrap">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    {req.city}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
            <PortalButton
              size="sm"
              variant="primary"
              icon={Handshake}
              onClick={() => router.push(`/admin-panel/matching?reqId=${req._id}`)}
            >
              Match console
            </PortalButton>
            {isModal && (
              <Link
                href={`/admin-panel/student-requirements/${req._id}`}
                className="hidden sm:inline-flex h-[34px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Full page
                <ExternalLink className="h-3 w-3" />
              </Link>
            )}
            <PortalButton
              size="sm"
              variant="dangerOutline"
              icon={Trash2}
              onClick={() => setIsDeleteOpen(true)}
            >
              Delete
            </PortalButton>
          </div>
        </div>
      </div>

      {/* Specifications grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200/80 bg-white p-3 min-w-0">
          <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Subject
          </span>
          <span className="mt-1 block break-words text-sm font-semibold text-slate-900">
            {req.subject}
          </span>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-3 min-w-0">
          <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Target level
          </span>
          <span className="mt-1 block break-words text-sm font-semibold text-slate-900">
            {req.level || "All stages"}
          </span>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-3 min-w-0">
          <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Mode
          </span>
          <span className="mt-1 block break-words text-sm font-semibold text-slate-900">
            {req.mode || "Online"}
          </span>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-3 min-w-0">
          <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Budget
          </span>
          <span className="mt-1 block break-words text-sm font-semibold text-slate-900 tabular-nums">
            {req.budget?.max
              ? `₹${req.budget.min || 0} – ₹${req.budget.max}`
              : "Flexible"}
          </span>
        </div>
      </div>

      {/* Schedule & Learning objective */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="space-y-2 rounded-xl border border-slate-200/80 bg-white p-4 min-w-0">
          <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Calendar className="h-3.5 w-3.5 text-yellow-600" />
            Preferred days &amp; timing
          </span>
          <div className="flex flex-wrap gap-1.5">
            {req.availability && req.availability.length > 0 ? (
              req.availability.map((day) => (
                <span
                  key={day}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700"
                >
                  {day}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400">Days flexible</span>
            )}
            {req.timeSlot &&
              req.timeSlot.length > 0 &&
              req.timeSlot.map((slot) => (
                <span
                  key={slot}
                  className="inline-flex items-center gap-1 rounded-md border border-yellow-200 bg-yellow-50 px-2 py-0.5 text-xs font-medium text-yellow-900"
                >
                  <Clock className="h-3 w-3" />
                  {slot}
                </span>
              ))}
          </div>
        </div>

        <div className="space-y-2 rounded-xl border border-slate-200/80 bg-white p-4 min-w-0">
          <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Target className="h-3.5 w-3.5 text-yellow-600" />
            Learning objective
          </span>
          <p className="break-words text-xs sm:text-[13px] leading-relaxed text-slate-700">
            {req.goal || "General subject coaching and exam preparation."}
          </p>
        </div>
      </div>

      {/* Matching Tutors */}
      <div className="space-y-3 pt-1">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Matching tutors ({matchedCandidates.length})
            </h3>
            <p className="text-xs text-slate-500">
              Ranked by subject, mode, schedule, and level compatibility.
            </p>
          </div>
          <button
            type="button"
            onClick={() => router.push(`/admin-panel/matching?reqId=${req._id}`)}
            className="inline-flex items-center gap-1 self-start text-xs font-medium text-yellow-700 hover:text-yellow-800 sm:self-auto cursor-pointer"
          >
            Open ranking console
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {matchLoading ? (
          <div className="space-y-2.5">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="animate-pulse rounded-xl border border-slate-200/80 bg-white p-3.5"
              >
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 shrink-0 rounded-full bg-slate-100" />
                  <div className="flex-1 space-y-1.5">
                    <div className="h-3.5 w-32 rounded bg-slate-200/80" />
                    <div className="h-3 w-48 rounded bg-slate-100" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : matchedCandidates.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-6 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-800">
              No approved tutors match &ldquo;{req.subject}&rdquo;
            </p>
            <p className="mx-auto max-w-md text-xs text-slate-500">
              Review pending tutor applications to approve new teachers, or adjust requirement mode.
            </p>
            <div className="pt-1">
              <PortalButton
                size="sm"
                onClick={() => router.push("/admin-panel/tutor-applications")}
              >
                View tutor applications
              </PortalButton>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200/80 bg-white">
            {matchedCandidates.slice(0, 5).map((cand) => {
              const score = cand.score;
              const isShortlisted = cand.currentStatus === "shortlisted";
              const isRecommended = cand.currentStatus === "recommended";

              return (
                <div
                  key={cand.teacherId}
                  className="p-3.5 sm:p-4 transition-colors hover:bg-slate-50/60"
                >
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-yellow-200 bg-yellow-50 text-xs font-semibold text-yellow-900">
                        {cand.fullName?.charAt(0)?.toUpperCase() || "T"}
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="truncate text-sm font-semibold text-slate-900">
                            {cand.fullName}
                          </h4>
                          {cand.currentStatus && (
                            <PortalBadge variant={cand.currentStatus} size="sm">
                              {cand.currentStatus}
                            </PortalBadge>
                          )}
                        </div>
                        <p className="truncate text-xs text-slate-500">
                          {cand.subject} • {cand.mode || "Online"} •{" "}
                          {cand.experience || "Not specified"}
                          {cand.city ? ` • ${cand.city}` : ""}
                        </p>
                        {cand.reasons?.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-0.5">
                            {cand.reasons.slice(0, 3).map((r, idx) => (
                              <span
                                key={idx}
                                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] text-slate-600"
                              >
                                <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-600" />
                                <span className="truncate max-w-[180px]">{r}</span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 md:justify-end md:border-l md:border-slate-100 md:pl-4 shrink-0">
                      <div className="text-left md:text-right">
                        <span
                          className={`block text-base font-semibold tabular-nums leading-none ${
                            score >= 80
                              ? "text-emerald-700"
                              : score >= 60
                              ? "text-yellow-700"
                              : "text-slate-600"
                          }`}
                        >
                          {score}%
                        </span>
                        <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                          Match
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={shortlistMutation.isPending || isShortlisted}
                          onClick={() => handleShortlist(cand)}
                          className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                            isShortlisted
                              ? "border-sky-200 bg-sky-50 text-sky-700 cursor-default"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
                          }`}
                        >
                          {shortlistMutation.isPending &&
                          pendingCandidateAction.id === cand.teacherId &&
                          pendingCandidateAction.type === "shortlist" ? (
                            <>
                              <Loader2 className="h-3 w-3 animate-spin" />
                              Saving...
                            </>
                          ) : (
                            <span>{isShortlisted ? "Shortlisted" : "Shortlist"}</span>
                          )}
                        </button>

                        <button
                          type="button"
                          disabled={recommendMutation.isPending || isRecommended}
                          onClick={() => handleRecommend(cand)}
                          className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                            isRecommended
                              ? "border-yellow-400 bg-yellow-100 text-yellow-900 cursor-default"
                              : "border-yellow-500/40 bg-yellow-400 text-slate-950 hover:bg-yellow-300 cursor-pointer"
                          }`}
                        >
                          {recommendMutation.isPending &&
                          pendingCandidateAction.id === cand.teacherId &&
                          pendingCandidateAction.type === "recommend" ? (
                            <>
                              <Loader2 className="h-3 w-3 animate-spin" />
                              Saving...
                            </>
                          ) : (
                            <span>{isRecommended ? "Recommended" : "Recommend"}</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Requirement Status */}
      <div className="space-y-2.5 rounded-xl border border-slate-200/80 bg-white p-4">
        <p className="text-xs font-medium text-slate-600">
          Update requirement status
        </p>
        <div className="flex flex-wrap gap-1.5">
          {STATUS_OPTIONS.map((st) => {
            const isActive = req.status === st;
            return (
              <button
                key={st}
                type="button"
                disabled={updateStatusMutation.isPending || isActive}
                onClick={() => handleStatusChange(st)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium capitalize transition-colors whitespace-nowrap ${
                  isActive
                    ? "border-yellow-500/40 bg-yellow-400 text-slate-950 font-semibold cursor-default"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
                }`}
              >
                {updateStatusMutation.isPending && pendingStatus === st && (
                  <Loader2 className="h-3 w-3 animate-spin" />
                )}
                <span>{st}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Activity notes */}
      <div className="space-y-3 border-t border-slate-200/80 pt-4">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Activity notes ({req.adminNotes?.length || 0})
        </h4>

        {req.adminNotes && req.adminNotes.length > 0 ? (
          <div className="max-h-48 space-y-2 overflow-y-auto pr-1">
            {req.adminNotes.map((n, i) => (
              <div
                key={i}
                className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3 text-xs"
              >
                <p className="break-words text-slate-800">{n.note}</p>
                <p className="mt-1 text-[11px] text-slate-400">
                  {n.admin?.fullName || "Admin"} •{" "}
                  {new Date(n.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-400">No activity notes recorded yet.</p>
        )}

        <form onSubmit={handleAddNote} className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Record call summary, student feedback, or follow-up notes..."
            className="h-[42px] sm:h-[38px] min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-base sm:text-[13px] text-slate-900 placeholder:text-slate-400 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-400/30"
          />
          <PortalButton
            type="submit"
            size="md"
            disabled={addNoteMutation.isPending || !newNote.trim()}
            isLoading={addNoteMutation.isPending}
          >
            Add note
          </PortalButton>
        </form>
      </div>

      <DeleteConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={() => deleteReqMutation.mutate(req._id)}
        title="Delete Student Requirement"
        message={`Are you sure you want to delete student requirement "${req.referenceCode}" (${req.name})? This will archive the requirement and remove it from active matching.`}
        confirmText="Delete Requirement"
        isDeleting={deleteReqMutation.isPending}
      />
    </div>
  );
}
