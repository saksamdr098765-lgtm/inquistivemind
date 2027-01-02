import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  adminCancelRecurringScheduleApi,
  adminCreateRecurringScheduleApi,
  adminExtendRecurringScheduleApi,
  adminGetRecurringSchedulesApi,
  adminListJobsApi,
  adminPauseRecurringScheduleApi,
  adminResumeRecurringScheduleApi,
  adminRetryJobApi,
  adminRetrySessionZoomApi,
  adminRunJobsApi,
  adminUpdateRecurringScheduleApi,
  adminUpdateSessionJoinPolicyApi,
  getSessionJoinAccessApi,
  getSessionJoinPolicyApi,
  getSessionZoomHostAccessApi,
} from "@/app/api/recurringScheduleApi";

function extractErr(err, fallback) {
  return err?.response?.data?.message || err?.message || fallback;
}

export function useRecurringSchedules(params = {}, options = {}) {
  return useQuery({
    queryKey: ["recurring-schedules", params],
    queryFn: async () => {
      const res = await adminGetRecurringSchedulesApi(params);
      return res.data;
    },
    enabled: options.enabled ?? true,
  });
}

function notifyConflicts(data) {
  const genConflicts = Array.isArray(data?.generation?.conflicts)
    ? data.generation.conflicts
    : [];
  const skipConflicts = Array.isArray(data?.skippedConflicts)
    ? data.skippedConflicts
    : [];
  const all = [...skipConflicts, ...genConflicts];
  if (all.length > 0) {
    toast.warning(
      `${all.length} date(s) skipped due to schedule conflicts: ${all[0].reason || "Time slot already booked."}`
    );
  }
}

export function useCreateRecurringSchedule(onSuccess) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => adminCreateRecurringScheduleApi(data),
    onSuccess: (res) => {
      const conflicts = res?.data?.generation?.conflicts || [];
      if (conflicts.length > 0) {
        toast.warning(res?.data?.message || "Recurring schedule created with conflicts.");
      } else {
        toast.success(res?.data?.message || "Recurring schedule created.");
      }
      qc.invalidateQueries({ queryKey: ["recurring-schedules"] });
      qc.invalidateQueries({ queryKey: ["class-sessions"] });
      qc.invalidateQueries({ queryKey: ["background-jobs"] });
      if (onSuccess) onSuccess(res.data);
    },
    onError: (err) => toast.error(extractErr(err, "Failed to create recurring schedule.")),
  });
}

export function useUpdateRecurringSchedule(onSuccess) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => adminUpdateRecurringScheduleApi(id, data),
    onSuccess: (res) => {
      const hasConflicts =
        (res?.data?.generation?.conflicts?.length || 0) > 0 ||
        (res?.data?.skippedConflicts?.length || 0) > 0;
      if (hasConflicts) {
        notifyConflicts(res.data);
      } else {
        toast.success(res?.data?.message || "Recurring schedule updated.");
      }
      qc.invalidateQueries({ queryKey: ["recurring-schedules"] });
      qc.invalidateQueries({ queryKey: ["class-sessions"] });
      qc.invalidateQueries({ queryKey: ["background-jobs"] });
      if (onSuccess) onSuccess(res.data);
    },
    onError: (err) => toast.error(extractErr(err, "Failed to update recurring schedule.")),
  });
}

export function usePauseRecurringSchedule() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => adminPauseRecurringScheduleApi(id),
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Schedule paused.");
      qc.invalidateQueries({ queryKey: ["recurring-schedules"] });
    },
    onError: (err) => toast.error(extractErr(err, "Failed to pause schedule.")),
  });
}

export function useResumeRecurringSchedule() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => adminResumeRecurringScheduleApi(id),
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Schedule resumed.");
      notifyConflicts(res?.data);
      qc.invalidateQueries({ queryKey: ["recurring-schedules"] });
      qc.invalidateQueries({ queryKey: ["class-sessions"] });
      qc.invalidateQueries({ queryKey: ["background-jobs"] });
    },
    onError: (err) => toast.error(extractErr(err, "Failed to resume schedule.")),
  });
}

export function useCancelRecurringSchedule(onSuccess) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }) => adminCancelRecurringScheduleApi(id, { reason }),
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Recurring schedule cancelled.");
      qc.invalidateQueries({ queryKey: ["recurring-schedules"] });
      qc.invalidateQueries({ queryKey: ["class-sessions"] });
      qc.invalidateQueries({ queryKey: ["background-jobs"] });
      if (onSuccess) onSuccess(res.data);
    },
    onError: (err) => toast.error(extractErr(err, "Failed to cancel schedule.")),
  });
}

export function useGenerateRecurringWindow() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => adminExtendRecurringScheduleApi(id),
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Generation window refreshed.");
      notifyConflicts(res?.data);
      qc.invalidateQueries({ queryKey: ["recurring-schedules"] });
      qc.invalidateQueries({ queryKey: ["class-sessions"] });
      qc.invalidateQueries({ queryKey: ["background-jobs"] });
    },
    onError: (err) => toast.error(extractErr(err, "Failed to extend schedule window.")),
  });
}

export function useBackgroundJobs(enabled = false) {
  return useQuery({
    queryKey: ["background-jobs"],
    queryFn: async () => {
      const res = await adminListJobsApi({ limit: 40 });
      return res.data;
    },
    enabled,
  });
}

export function useRetryBackgroundJob() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => adminRetryJobApi(id),
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Job re-queued.");
      qc.invalidateQueries({ queryKey: ["background-jobs"] });
      qc.invalidateQueries({ queryKey: ["class-sessions"] });
    },
    onError: (err) => toast.error(extractErr(err, "Failed to retry job.")),
  });
}

export function useRunJobsAndExtend() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => adminRunJobsApi(),
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Background queue processed.");
      qc.invalidateQueries({ queryKey: ["background-jobs"] });
      qc.invalidateQueries({ queryKey: ["class-sessions"] });
      qc.invalidateQueries({ queryKey: ["recurring-schedules"] });
    },
    onError: (err) => toast.error(extractErr(err, "Failed to run background queue.")),
  });
}

export function useRetryZoomSync() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (sessionId) => adminRetrySessionZoomApi(sessionId),
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Zoom sync queued.");
      qc.invalidateQueries({ queryKey: ["class-sessions"] });
      qc.invalidateQueries({ queryKey: ["background-jobs"] });
    },
    onError: (err) => toast.error(extractErr(err, "Failed to retry Zoom sync.")),
  });
}

export function useZoomHostAccess() {
  return useMutation({
    mutationFn: (sessionId) => getSessionZoomHostAccessApi(sessionId),
    onSuccess: (res) => {
      const startUrl = res?.data?.hostAccess?.startUrl;
      if (startUrl && /^https?:\/\//i.test(startUrl)) {
        window.open(startUrl, "_blank", "noopener,noreferrer");
        toast.success("Fresh Zoom host link opened.");
      } else {
        toast.error("Zoom did not return a valid host start URL.");
      }
    },
    onError: (err) =>
      toast.error(extractErr(err, "Unable to fetch Zoom host start link.")),
  });
}

export function useSessionJoinAccess() {
  return useMutation({
    mutationFn: (sessionId) => getSessionJoinAccessApi(sessionId),
    onSuccess: (res) => {
      const joinUrl = res?.data?.joinUrl;
      if (joinUrl && /^https?:\/\//i.test(joinUrl)) {
        window.open(joinUrl, "_blank", "noopener,noreferrer");
      } else {
        toast.error("No valid meeting link is available yet.");
      }
    },
    onError: (err) =>
      toast.error(extractErr(err, "Joining is not available right now.")),
  });
}

export function useSessionJoinPolicy(enabled = true) {
  return useQuery({
    queryKey: ["session-join-policy"],
    queryFn: async () => {
      const res = await getSessionJoinPolicyApi();
      return res.data;
    },
    enabled,
  });
}

export function useUpdateSessionJoinPolicy() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => adminUpdateSessionJoinPolicyApi(data),
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Joining window policy saved.");
      qc.invalidateQueries({ queryKey: ["session-join-policy"] });
      qc.invalidateQueries({ queryKey: ["class-sessions"] });
    },
    onError: (err) =>
      toast.error(extractErr(err, "Failed to update joining window policy.")),
  });
}
