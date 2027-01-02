"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Clock, Play, RefreshCw, Save } from "lucide-react";
import { toast } from "sonner";
import Modal from "@/app/Components/ui/Modals";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import {
  useBackgroundJobs,
  useRetryBackgroundJob,
  useRunJobsAndExtend,
  useSessionJoinPolicy,
  useUpdateSessionJoinPolicy,
} from "@/Hooks/useRecurringSchedules";

const JOB_VARIANT = {
  pending: "yellow",
  processing: "scheduled",
  completed: "completed",
  failed: "cancelled",
  dead: "cancelled",
};

function JoinPolicyForm({ policy, onSave, isSaving }) {
  const [beforeMin, setBeforeMin] = useState(
    String(policy?.joinWindowMinutesBefore ?? 15)
  );
  const [afterMin, setAfterMin] = useState(
    String(policy?.joinGraceMinutesAfterEnd ?? 15)
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const b = Number(beforeMin);
    const a = Number(afterMin);
    if (!Number.isInteger(b) || b < 0 || b > 120) {
      toast.error("Join window before start must be an integer between 0 and 120 minutes.");
      return;
    }
    if (!Number.isInteger(a) || a < 0 || a > 120) {
      toast.error("Grace window after end must be an integer between 0 and 120 minutes.");
      return;
    }
    onSave({ joinWindowMinutesBefore: b, joinGraceMinutesAfterEnd: a });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5 space-y-3"
    >
      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-600">
        Joining Window Policy (Academy-wide)
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <PortalInput
          label="Open join before start (minutes)"
          type="number"
          min={0}
          max={120}
          value={beforeMin}
          onChange={(e) => setBeforeMin(e.target.value)}
        />
        <PortalInput
          label="Grace period after end (minutes)"
          type="number"
          min={0}
          max={120}
          value={afterMin}
          onChange={(e) => setAfterMin(e.target.value)}
        />
      </div>
      <div className="flex justify-end">
        <PortalButton
          type="submit"
          variant="secondary"
          size="sm"
          icon={Save}
          isLoading={isSaving}
        >
          Save Policy
        </PortalButton>
      </div>
    </form>
  );
}

export default function ZoomJobsModal({ isOpen, onClose }) {
  const { data, isLoading, refetch, isFetching } = useBackgroundJobs(isOpen);
  const { data: policyData } = useSessionJoinPolicy(isOpen);
  const policyMutation = useUpdateSessionJoinPolicy();
  const retryMutation = useRetryBackgroundJob();
  const runMutation = useRunJobsAndExtend();

  const health = data?.health || {};
  const summary = data?.summary || { pending: 0, processing: 0, completed: 0, failed: 0, dead: 0 };
  const jobs = data?.jobs || [];
  const policy = policyData?.policy;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title="Zoom, Policy & Background Jobs"
      subtitle="Configure the session joining window, inspect Zoom API health, and retry failed sync jobs."
      actions={
        <div className="flex flex-wrap items-center justify-end gap-2">
          <PortalButton
            variant="secondary"
            size="sm"
            icon={RefreshCw}
            isLoading={isFetching}
            onClick={() => refetch()}
          >
            Refresh
          </PortalButton>
          <PortalButton
            variant="primary"
            size="sm"
            icon={Play}
            isLoading={runMutation.isPending}
            onClick={() => runMutation.mutate()}
          >
            Run queue & extend
          </PortalButton>
          <PortalButton variant="outline" size="sm" onClick={onClose}>
            Close
          </PortalButton>
        </div>
      }
    >
      <div className="space-y-4 p-4 sm:p-6 overflow-y-auto">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3">
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              Zoom API
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-slate-900">
              {health.zoomConfigured ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
              )}
              {health.zoomConfigured ? "Configured" : "Not Configured"}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3">
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              Account Plan
            </p>
            <p className="mt-1 text-xs font-semibold uppercase text-slate-900">
              {health.planMode || "basic"}
              {(health.planMode || "basic") === "basic" && (
                <span className="ml-1 font-normal normal-case text-slate-500">(40m limit)</span>
              )}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3">
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              Webhooks
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-900">
              {health.webhookConfigured ? "Secret Configured" : "Secret Missing"}
            </p>
          </div>
        </div>

        <JoinPolicyForm
          key={`${policy?.joinWindowMinutesBefore ?? 15}-${policy?.joinGraceMinutesAfterEnd ?? 15}`}
          policy={policy}
          isSaving={policyMutation.isPending}
          onSave={(payload) => policyMutation.mutate(payload)}
        />

        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-lg border border-yellow-200 bg-yellow-50 px-2.5 py-1 font-medium text-yellow-900">
            Pending: {summary.pending}
          </span>
          <span className="rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 font-medium text-sky-900">
            Processing: {summary.processing}
          </span>
          <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-medium text-emerald-900">
            Completed: {summary.completed}
          </span>
          <span className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 font-medium text-rose-900">
            Failed/Dead: {(summary.failed || 0) + (summary.dead || 0)}
          </span>
        </div>

        {isLoading ? (
          <p className="text-xs text-slate-500 py-6 text-center">Loading jobs...</p>
        ) : jobs.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
            No background jobs recorded yet.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 rounded-xl border border-slate-200/80 bg-white">
            {jobs.map((job) => (
              <div
                key={job._id}
                className="flex flex-col gap-2 p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-slate-900">{job.type}</span>
                    <PortalBadge variant={JOB_VARIANT[job.status] || "slate"} size="sm">
                      {job.status}
                    </PortalBadge>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                      <Clock className="h-3 w-3" />
                      Attempts {job.attempts}/{job.maxAttempts}
                    </span>
                  </div>
                  {job.lastError && (
                    <p className="text-[11px] text-rose-700 break-words">{job.lastError}</p>
                  )}
                </div>

                {["failed", "dead"].includes(job.status) && (
                  <PortalButton
                    variant="secondary"
                    size="sm"
                    icon={RefreshCw}
                    isLoading={retryMutation.isPending}
                    onClick={() => retryMutation.mutate(job._id)}
                  >
                    Retry
                  </PortalButton>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </Modal>
  );
}
