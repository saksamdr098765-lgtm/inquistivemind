import { formatSessionDateTime } from "@/Utils/formatSessionDate";

export function isSafeHttpMeetingUrl(url) {
  if (typeof url !== "string" || !url.trim()) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function mergeScheduleItems(sessions = [], classLinks = [], options = {}) {
  const { upcomingOnly = false, limit = 0 } = options;
  const nowMs = Date.now();

  const normalizedSessions = (Array.isArray(sessions) ? sessions : []).map((s) => {
    const startMs = s.startAt ? new Date(s.startAt).getTime() : Number.MAX_SAFE_INTEGER;
    const endMs = s.endAt
      ? new Date(s.endAt).getTime()
      : startMs + (Number(s.durationMinutes) || 60) * 60000;
    return {
      _id: s._id,
      key: `session-${s._id}`,
      source: "session",
      title: s.title,
      description: s.description || "",
      status: s.status || "scheduled",
      startAt: s.startAt,
      endAt: s.endAt,
      durationMinutes: s.durationMinutes || 60,
      timezone: s.timezone || "Asia/Kolkata",
      platform: s.platform || "zoom",
      meetingLink:
        s.status === "cancelled" || s.joinAccess?.canJoin === false
          ? ""
          : s.meetingLink || "",
      joinAccess: s.joinAccess || null,
      recordingUrl: "",
      classNumber: null,
      batchId: s.batch?._id || s.batch || null,
      batchName: s.batch?.name || "",
      teacherName: s.teacher?.fullName || "",
      rescheduled: Array.isArray(s.rescheduleHistory) && s.rescheduleHistory.length > 0,
      displayDateTime: formatSessionDateTime(s.startAt, s.timezone || "Asia/Kolkata"),
      sortTime: Number.isFinite(startMs) ? startMs : Number.MAX_SAFE_INTEGER,
      endTime: Number.isFinite(endMs) ? endMs : Number.MAX_SAFE_INTEGER,
    };
  });

  const normalizedLinks = (Array.isArray(classLinks) ? classLinks : []).map((c) => {
    const startMs = c.meetingDate ? new Date(c.meetingDate).getTime() : Number.MAX_SAFE_INTEGER;
    const dur = Number(c.durationMinutes) || 60;
    const endMs = startMs + dur * 60000;
    return {
      _id: c._id,
      key: `link-${c._id}`,
      source: "legacy",
      title: c.title,
      description: c.description || "",
      status: c.status || "scheduled",
      startAt: c.meetingDate,
      endAt: null,
      durationMinutes: dur,
      timezone: "Asia/Kolkata",
      platform: c.platform || c.batch?.meetingPlatform || "zoom",
      meetingLink: c.status === "cancelled" ? "" : c.meetingLink || "",
      recordingUrl: c.recordingUrl || "",
      classNumber: c.classNumber || null,
      batchId: c.batch?._id || c.batch || null,
      batchName: c.batch?.name || "",
      teacherName: "",
      rescheduled: false,
      displayDateTime: formatSessionDateTime(c.meetingDate, "Asia/Kolkata"),
      sortTime: Number.isFinite(startMs) ? startMs : Number.MAX_SAFE_INTEGER,
      endTime: Number.isFinite(endMs) ? endMs : Number.MAX_SAFE_INTEGER,
    };
  });

  let merged = [...normalizedSessions, ...normalizedLinks];
  if (upcomingOnly) {
    merged = merged.filter(
      (item) =>
        (item.status === "scheduled" || item.status === "live") &&
        item.endTime >= nowMs
    );
  }

  merged.sort((a, b) => a.sortTime - b.sortTime);
  if (limit > 0) merged = merged.slice(0, limit);
  return merged;
}
