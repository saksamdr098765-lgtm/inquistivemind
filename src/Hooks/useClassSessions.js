import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  adminCancelSessionApi,
  adminCompleteSessionApi,
  adminCreateSessionApi,
  adminDeleteSessionApi,
  adminGetSessionFormOptionsApi,
  adminGetSessionsApi,
  adminRescheduleSessionApi,
  adminUpdateSessionApi,
  getSessionByIdApi,
  studentGetMySessionsApi,
  teacherGetMySessionsApi,
} from "@/app/api/classSessionApi";

function extractErrorMessage(err, fallback) {
  return err?.response?.data?.message || err?.message || fallback;
}

export function useAdminSessions(params = {}) {
  return useQuery({
    queryKey: ["class-sessions", "admin", params],
    queryFn: async () => {
      const res = await adminGetSessionsApi(params);
      return res.data;
    },
    placeholderData: keepPreviousData,
    // Auto-poll every 3s only while Zoom jobs are actively in flight (stops once synced/failed)
    refetchInterval: (query) => {
      const list = query.state.data?.sessions || [];
      const hasInFlight = list.some(
        (s) =>
          s.platform === "zoom" &&
          s.status !== "cancelled" &&
          ["pending", "creating", "update_pending", "cancellation_pending"].includes(
            s.zoom?.status
          ) &&
          !(
            s.zoom?.status === "pending" &&
            Number(s.zoom?.retryCount || 0) > 0 &&
            s.zoom?.lastError
          )
      );
      return hasInFlight ? 3000 : false;
    },
  });
}

export function useAdminSessionFormOptions(enabled = true) {
  return useQuery({
    queryKey: ["class-sessions", "form-options"],
    queryFn: async () => {
      const res = await adminGetSessionFormOptionsApi();
      return res.data.options;
    },
    enabled,
    staleTime: 60 * 1000,
  });
}

export function useTeacherSessions(params = {}, options = {}) {
  return useQuery({
    queryKey: ["class-sessions", "teacher", params],
    queryFn: async () => {
      const res = await teacherGetMySessionsApi(params);
      return res.data;
    },
    placeholderData: keepPreviousData,
    enabled: options.enabled ?? true,
  });
}

export function useStudentSessions(params = {}, options = {}) {
  return useQuery({
    queryKey: ["class-sessions", "student", params],
    queryFn: async () => {
      const res = await studentGetMySessionsApi(params);
      return res.data;
    },
    placeholderData: keepPreviousData,
    enabled: options.enabled ?? true,
  });
}

export function useClassSessionDetail(id, enabled = true) {
  return useQuery({
    queryKey: ["class-sessions", "detail", id],
    queryFn: async () => {
      const res = await getSessionByIdApi(id);
      return res.data.session;
    },
    enabled: Boolean(id) && enabled,
  });
}

export function useAdminCreateSession(onSuccess) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => adminCreateSessionApi(data),
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Session scheduled successfully.");
      qc.invalidateQueries({ queryKey: ["class-sessions"] });
      if (onSuccess) onSuccess(res.data);
    },
    onError: (err) => toast.error(extractErrorMessage(err, "Failed to schedule session.")),
  });
}

export function useAdminUpdateSession(onSuccess) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => adminUpdateSessionApi(id, data),
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Session updated successfully.");
      qc.invalidateQueries({ queryKey: ["class-sessions"] });
      if (onSuccess) onSuccess(res.data);
    },
    onError: (err) => toast.error(extractErrorMessage(err, "Failed to update session.")),
  });
}

export function useAdminRescheduleSession(onSuccess) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => adminRescheduleSessionApi(id, data),
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Session rescheduled successfully.");
      qc.invalidateQueries({ queryKey: ["class-sessions"] });
      if (onSuccess) onSuccess(res.data);
    },
    onError: (err) => toast.error(extractErrorMessage(err, "Failed to reschedule session.")),
  });
}

export function useAdminCancelSession(onSuccess) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason, scope }) =>
      adminCancelSessionApi(id, { reason, ...(scope ? { scope } : {}) }),
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Session cancelled.");
      qc.invalidateQueries({ queryKey: ["class-sessions"] });
      qc.invalidateQueries({ queryKey: ["recurring-schedules"] });
      qc.invalidateQueries({ queryKey: ["background-jobs"] });
      if (onSuccess) onSuccess(res.data);
    },
    onError: (err) => toast.error(extractErrorMessage(err, "Failed to cancel session.")),
  });
}

export function useAdminCompleteSession(onSuccess) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => adminCompleteSessionApi(id),
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Session marked as completed.");
      qc.invalidateQueries({ queryKey: ["class-sessions"] });
      if (onSuccess) onSuccess(res.data);
    },
    onError: (err) => toast.error(extractErrorMessage(err, "Failed to complete session.")),
  });
}

export function useAdminDeleteSession(onSuccess) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => adminDeleteSessionApi(id),
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Session deleted.");
      qc.invalidateQueries({ queryKey: ["class-sessions"] });
      if (onSuccess) onSuccess(res.data);
    },
    onError: (err) => toast.error(extractErrorMessage(err, "Failed to delete session.")),
  });
}
