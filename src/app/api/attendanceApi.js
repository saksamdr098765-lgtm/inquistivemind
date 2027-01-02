import axiosInstance from "./apiInstance";

// Admin attendance endpoints
export const adminGetAttendancesApi = (params = {}) =>
  axiosInstance.get("/attendance", { params });

export const adminGetPendingAttendanceSessionsApi = (params = {}) =>
  axiosInstance.get("/attendance/pending-sessions", { params });

export const adminGetAttendanceReportsApi = (params = {}) =>
  axiosInstance.get("/attendance/reports", { params });

export const adminReviewAttendanceApi = (id, data) =>
  axiosInstance.post(`/attendance/${id}/review`, data);

// Teacher & Student self endpoints
export const teacherGetMyAttendanceApi = (params = {}) =>
  axiosInstance.get("/attendance/teacher/my", { params });

export const studentGetMyAttendanceApi = (params = {}) =>
  axiosInstance.get("/attendance/student/my", { params });

// Shared session attendance endpoints (RBAC enforced server-side)
export const getSessionAttendanceApi = (sessionId) =>
  axiosInstance.get(`/attendance/${sessionId}`);

export const submitSessionAttendanceApi = (sessionId, data) =>
  axiosInstance.post(`/attendance/sessions/${sessionId}/submit`, data);
