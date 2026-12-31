"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  ArrowLeft,
  Loader2,
  ArrowLeftRight,
  Eye,
} from "lucide-react";
import { useAdminStudentRequirements } from "@/Hooks/useAdminStudentRequirements";
import { useAdminMatchingCandidates } from "@/Hooks/useAdminMatching";
import {
  useAdminShortlistCandidateMutation,
  useAdminRecommendCandidateMutation,
  useAdminUpdateMatchStatusMutation,
} from "@/app/mutations/AdminMutations";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";

function MatchingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const queryReqId = searchParams.get("reqId") || "";

  const [manualReqId, setManualReqId] = useState("");
  const [pendingCandidateAction, setPendingCandidateAction] = useState({
    id: null,
    type: null,
  });

  const { data: reqData, isLoading: reqLoading } = useAdminStudentRequirements(
    1,
    "",
    "",
    "",
    ""
  );

  const requirements = reqData?.requirements || [];
  const selectedReqId = queryReqId || manualReqId || requirements[0]?._id || "";

  const {
    data: matchData,
    isLoading: matchLoading,
    isFetching: matchFetching,
    refetch,
  } = useAdminMatchingCandidates(selectedReqId);

  const requirement = matchData?.requirement;
  const candidates = matchData?.candidates || [];

  const shortlistMutation = useAdminShortlistCandidateMutation(() => refetch());
  const recommendMutation = useAdminRecommendCandidateMutation(() => refetch());
  const updateMatchMutation = useAdminUpdateMatchStatusMutation(() => refetch());

  const handleShortlist = (candidate) => {
    setPendingCandidateAction({ id: candidate.teacherId, type: "shortlist" });
    shortlistMutation.mutate(
      {
        requirementId: selectedReqId,
        teacherId: candidate.teacherId,
        score: candidate.score,
        reasons: candidate.reasons,
      },
      {
        onSettled: () => setPendingCandidateAction({ id: null, type: null }),
      }
    );
  };

  const handleRecommend = (candidate) => {
    setPendingCandidateAction({ id: candidate.teacherId, type: "recommend" });
    recommendMutation.mutate(
      {
        requirementId: selectedReqId,
        teacherId: candidate.teacherId,
        score: candidate.score,
        reasons: candidate.reasons,
      },
      {
        onSettled: () => setPendingCandidateAction({ id: null, type: null }),
      }
    );
  };

  const handleUpdateStatus = (matchId, newStatus) => {
    updateMatchMutation.mutate({
      matchId,
      data: { status: newStatus },
    });
  };

  return (
    <div className="space-y-5">
      <PortalPageHeader
        title="Tutor Matching"
        description="Compare approved tutors against student requirements by subject, teaching mode, level, and schedule."
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Tutor Matching" },
        ]}
        actions={
          <button
            type="button"
            onClick={() => router.push("/admin-panel/student-requirements")}
            className="inline-flex h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All requirements
          </button>
        }
      />

      {/* Requirement selector */}
      <PortalCard padding="p-4">
        <div className="max-w-lg">
          <PortalSelect
            label="Active student requirement"
            value={selectedReqId}
            isLoading={reqLoading || matchFetching}
            onChange={(e) => {
              setManualReqId(e.target.value);
              router.push(`/admin-panel/matching?reqId=${e.target.value}`);
            }}
          >
            {requirements.length === 0 ? (
              <option value="">No student requirements available</option>
            ) : (
              requirements.map((r) => (
                <option key={r._id} value={r._id}>
                  {r.referenceCode} — {r.name} ({r.subject})
                </option>
              ))
            )}
          </PortalSelect>
        </div>
      </PortalCard>

      {matchFetching && !matchLoading && (
        <div className="h-0.5 w-full overflow-hidden rounded-full bg-yellow-100">
          <div className="h-full w-1/3 animate-pulse bg-yellow-500" />
        </div>
      )}

      {/* Selected Student Summary */}
      {matchLoading && !requirement ? (
        <PortalSkeleton type="card" />
      ) : requirement ? (
        <div className="rounded-xl border border-yellow-200/90 bg-yellow-50/40 p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 flex-1 items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-yellow-300 bg-yellow-400 text-base font-semibold text-slate-950">
                {requirement.name?.charAt(0)?.toUpperCase() || "S"}
              </div>

              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-yellow-300/80 bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-yellow-900">
                    {requirement.referenceCode}
                  </span>
                  <h2 className="truncate text-base font-semibold text-slate-900">
                    {requirement.name}
                  </h2>
                  <PortalBadge variant={requirement.status} size="sm">
                    {requirement.status}
                  </PortalBadge>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                  {requirement.email && (
                    <a
                      href={`mailto:${requirement.email}`}
                      className="inline-flex min-w-0 items-center gap-1.5 font-medium text-slate-700 hover:text-yellow-700"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span className="truncate max-w-[220px]">{requirement.email}</span>
                    </a>
                  )}
                  {requirement.phone && (
                    <a
                      href={`tel:${requirement.phone}`}
                      className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-yellow-700 whitespace-nowrap"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span>{requirement.phone}</span>
                    </a>
                  )}
                  {requirement.city && (
                    <span className="inline-flex items-center gap-1 text-slate-500 whitespace-nowrap">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      {requirement.city}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-xs">
                  <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-medium text-slate-800">
                    Subject: {requirement.subject}
                  </span>
                  <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-slate-600">
                    Mode: {requirement.mode || "Online"}
                  </span>
                  <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-slate-600">
                    Level: {requirement.level || "Any"}
                  </span>
                  <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-slate-600">
                    Days: {requirement.availability?.join(", ") || "Flexible"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Candidates */}
      <PortalCard
        header={`Eligible tutor candidates (${candidates.length})`}
        description="Ranked deterministically by compatibility score."
        noPadding
      >
        {matchLoading ? (
          <div className="divide-y divide-slate-100">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse p-4 sm:p-5">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 shrink-0 rounded-full bg-slate-100" />
                  <div className="flex-1 space-y-1.5">
                    <div className="h-4 w-40 rounded bg-slate-200/80" />
                    <div className="h-3 w-64 max-w-full rounded bg-slate-100" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : candidates.length === 0 ? (
          <PortalEmptyState
            icon={ArrowLeftRight}
            title="No eligible tutors found"
            description={
              requirement?.subject
                ? `No approved tutors currently match "${requirement.subject}" or the requested schedule.`
                : "Select a student requirement above to evaluate tutor matches."
            }
          />
        ) : (
          <div className="divide-y divide-slate-100">
            {candidates.map((cand) => {
              const score = cand.score;
              const isMatch = cand.existingMatch;
              const matchStatus = cand.currentStatus;

              return (
                <div
                  key={cand.teacherId}
                  className="p-4 sm:p-5 transition-colors hover:bg-slate-50/60"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-yellow-200 bg-yellow-50 text-sm font-semibold text-yellow-900">
                        {cand.fullName?.charAt(0)?.toUpperCase() || "T"}
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="truncate text-sm font-semibold text-slate-900">
                            {cand.fullName}
                          </h4>
                          {cand.isPublished && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                              <Eye className="h-3 w-3" />
                              Published
                            </span>
                          )}
                          {matchStatus && (
                            <PortalBadge variant={matchStatus} size="sm">
                              {matchStatus}
                            </PortalBadge>
                          )}
                        </div>

                        <p className="text-xs text-slate-500">
                          {cand.subject} • {cand.experience || "Not specified"} •{" "}
                          {cand.mode || "Online"}
                          {cand.city ? ` • ${cand.city}` : ""}
                        </p>

                        {cand.reasons?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {cand.reasons.map((reason, idx) => (
                              <span
                                key={idx}
                                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] text-slate-600"
                              >
                                <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-600" />
                                <span>{reason}</span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:border-l lg:border-slate-100 lg:pl-5 shrink-0">
                      <div className="flex items-baseline gap-2 sm:flex-col sm:items-end sm:gap-0">
                        <span
                          className={`text-xl font-semibold tabular-nums leading-none ${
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
                          Compatibility
                        </span>
                      </div>

                      <div className="flex flex-col gap-2">
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={
                              shortlistMutation.isPending ||
                              matchStatus === "shortlisted"
                            }
                            onClick={() => handleShortlist(cand)}
                            className={`inline-flex h-9 sm:h-8 items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                              matchStatus === "shortlisted"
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
                              <span>
                                {matchStatus === "shortlisted"
                                  ? "Shortlisted"
                                  : "Shortlist"}
                              </span>
                            )}
                          </button>

                          <button
                            type="button"
                            disabled={
                              recommendMutation.isPending ||
                              matchStatus === "recommended"
                            }
                            onClick={() => handleRecommend(cand)}
                            className={`inline-flex h-9 sm:h-8 items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                              matchStatus === "recommended"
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
                              <span>
                                {matchStatus === "recommended"
                                  ? "Recommended"
                                  : "Recommend"}
                              </span>
                            )}
                          </button>
                        </div>

                        {isMatch && (
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-medium text-slate-400">
                              Outcome
                            </span>
                            <select
                              aria-label={`Outcome for ${cand.fullName}`}
                              value={matchStatus}
                              onChange={(e) =>
                                handleUpdateStatus(isMatch._id, e.target.value)
                              }
                              className="h-8 flex-1 rounded-lg border border-slate-200 bg-white px-2 text-xs font-medium text-slate-700 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-400/30"
                            >
                              <option value="shortlisted">Shortlisted</option>
                              <option value="recommended">Recommended</option>
                              <option value="contacted">Contacted</option>
                              <option value="accepted">Accepted / Joined</option>
                              <option value="rejected">Declined</option>
                            </select>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </PortalCard>
    </div>
  );
}

export default function MatchingPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <PortalSkeleton type="card" />
          <PortalSkeleton type="table" />
        </div>
      }
    >
      <MatchingContent />
    </Suspense>
  );
}
