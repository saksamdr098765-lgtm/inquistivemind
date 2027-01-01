import api from "./apiInstance";

export function adminGetSessionsApi(params = {}) {
  return api.get("/class-sessions", { params });
}

export function adminGetSessionFormOptionsApi() {
  return api.get("/class-sessions/form-options");
}

export function adminCreateSessionApi(data) {
  return api.post("/class-sessions", data);
}

export function adminUpdateSessionApi(id, data) {
  return api.patch(`/class-sessions/${id}`, data);
}

export function adminRescheduleSessionApi(id, data) {
  return api.post(`/class-sessions/${id}/reschedule`, data);
}

export function adminCancelSessionApi(id, data = {}) {
  return api.post(`/class-sessions/${id}/cancel`, data);
}

export function adminCompleteSessionApi(id) {
  return api.post(`/class-sessions/${id}/complete`);
}

export function adminDeleteSessionApi(id) {
  return api.delete(`/class-sessions/${id}`);
}

export function getSessionByIdApi(id) {
  return api.get(`/class-sessions/${id}`);
}

export function teacherGetMySessionsApi(params = {}) {
  return api.get("/class-sessions/teacher/my", { params });
}

export function studentGetMySessionsApi(params = {}) {
  return api.get("/class-sessions/student/my", { params });
}
