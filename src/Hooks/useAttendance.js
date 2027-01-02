import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  adminGetAttendanceReportsApi,
  adminGetAttendancesApi,
  adminGetPendingAttendanceSessionsApi,
  adminReviewAttendanceApi,
  getSessionAttendanceApi,
  studentGetMyAttendanceApi,
  submitSessionAttendanceApi,
  teacherGetMyAttendanceApi,
} from "@/app/api/attendanceApi";

function extractErr(err, fallback) {
  return err?.response?.data?.message || err?.message || fallback;
}

export function useAdminAttendances(params = {}, options = {}) {
  return useQuery({
    queryKey: ["attendance", "admin", params],
    queryFn: async () => (await adminGetAttendancesApi(params)).data,
    placeholderData: keepPreviousData,
    enabled: options.enabled ?? true,
  });
}

export function useAdminPendingAttendanceSessions(params = {}, options = {}) {
  return useQuery({
    queryKey: ["attendance", "pending-sessions", params],
    queryFn: async () => (await adminGetPendingAttendanceSessionsApi(params)).data,
    placeholderData: keepPreviousData,
    enabled: options.enabled ?? true,
  });
}

export function useAdminAttendanceReports(params = {}, options = {}) {
  return useQuery({
    queryKey: ["attendance", "reports", params],
    queryFn: async () => (await adminGetAttendanceReportsApi(params)).data,
    placeholderData: keepPreviousData,
    enabled: options.enabled ?? true,
  });
}

export function useTeacherAttendance(params = {}, options = {}) {
  return useQuery({
    queryKey: ["attendance", "teacher", params],
    queryFn: async () => (await teacherGetMyAttendanceApi(params)).data,
    placeholderData: keepPreviousData,
    enabled: options.enabled ?? true,
  });
}

export function useStudentAttendance(params = {}, options = {}) {
  return useQuery({
    queryKey: ["attendance", "student", params],
    queryFn: async () => (await studentGetMyAttendanceApi(params)).data,
    placeholderData: keepPreviousData,
    enabled: options.enabled ?? true,
  });
}

export function useSessionAttendance(sessionId, enabled = true) {
  return useQuery({
    queryKey: ["attendance", "session", sessionId],
    queryFn: async () => (await getSessionAttendanceApi(sessionId)).data,
    enabled: Boolean(sessionId) && enabled,
  });
}

export function useSubmitAttendance(onSuccess) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ sessionId, data }) => submitSessionAttendanceApi(sessionId, data),
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Attendance saved.");
      qc.invalidateQueries({ queryKey: ["attendance"] });
      qc.invalidateQueries({ queryKey: ["class-sessions"] });
      if (onSuccess) onSuccess(res.data);
    },
    onError: (err) => toast.error(extractErr(err, "Failed to submit attendance.")),
  });
}

export function useReviewAttendance(onSuccess) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, decision, note }) =>
      adminReviewAttendanceApi(id, { decision, note }),
    onSuccess: (res) => {
      toast.success(res?.data?.message || "Attendance reviewed.");
      qc.invalidateQueries({ queryKey: ["attendance"] });
      qc.invalidateQueries({ queryKey: ["class-sessions"] });
      if (onSuccess) onSuccess(res.data);
    },
    onError: (err) => toast.error(extractErr(err, "Failed to review attendance.")),
  });
}
