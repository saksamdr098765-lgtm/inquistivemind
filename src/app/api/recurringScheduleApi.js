import axiosInstance from "./apiInstance";

// Recurring schedules (admin only)
export const adminGetRecurringSchedulesApi = (params = {}) =>
  axiosInstance.get("/recurring-schedules", { params });

export const adminCreateRecurringScheduleApi = (data) =>
  axiosInstance.post("/recurring-schedules", data);

export const adminUpdateRecurringScheduleApi = (id, data) =>
  axiosInstance.patch(`/recurring-schedules/${id}`, data);

export const adminPauseRecurringScheduleApi = (id) =>
  axiosInstance.post(`/recurring-schedules/${id}/pause`);

export const adminResumeRecurringScheduleApi = (id) =>
  axiosInstance.post(`/recurring-schedules/${id}/resume`);

export const adminCancelRecurringScheduleApi = (id, data = {}) =>
  axiosInstance.post(`/recurring-schedules/${id}/cancel`, data);

export const adminExtendRecurringScheduleApi = (id) =>
  axiosInstance.post(`/recurring-schedules/${id}/generate`);

// Background jobs & Zoom ops
export const adminListJobsApi = (params = {}) =>
  axiosInstance.get("/jobs", { params });

export const adminRetryJobApi = (id) =>
  axiosInstance.post(`/jobs/${id}/retry`);

export const adminRunJobsApi = () =>
  axiosInstance.post("/jobs/run");

// Session Zoom & time-window join actions
export const getSessionJoinAccessApi = (id) =>
  axiosInstance.post(`/class-sessions/${id}/join-access`);

export const getSessionZoomHostAccessApi = (id) =>
  axiosInstance.post(`/class-sessions/${id}/zoom/host-access`);

export const adminRetrySessionZoomApi = (id) =>
  axiosInstance.post(`/class-sessions/${id}/zoom/retry`);

// Academy session join-window policy
export const getSessionJoinPolicyApi = () =>
  axiosInstance.get("/class-sessions/policy");

export const adminUpdateSessionJoinPolicyApi = (data) =>
  axiosInstance.patch("/class-sessions/policy", data);
