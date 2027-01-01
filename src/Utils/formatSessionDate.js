export const SESSION_TIMEZONES = [
  { value: "Asia/Kolkata", label: "IST — Asia/Kolkata (UTC+05:30)" },
  { value: "America/Toronto", label: "ET — America/Toronto" },
  { value: "America/Vancouver", label: "PT — America/Vancouver" },
  { value: "America/New_York", label: "ET — America/New_York" },
  { value: "Europe/Paris", label: "CET — Europe/Paris" },
  { value: "Europe/London", label: "GMT/BST — Europe/London" },
  { value: "Asia/Dubai", label: "GST — Asia/Dubai" },
  { value: "UTC", label: "UTC" },
];

export const SESSION_PLATFORMS = [
  { value: "zoom", label: "Zoom" },
  { value: "google-meet", label: "Google Meet" },
  { value: "teams", label: "Microsoft Teams" },
  { value: "offline", label: "In-person / Offline" },
  { value: "custom", label: "Custom Link" },
];

export function formatPlatformLabel(platform) {
  const found = SESSION_PLATFORMS.find((p) => p.value === platform);
  return found ? found.label : platform || "Zoom";
}

function safeTz(timezone) {
  try {
    if (timezone) {
      new Intl.DateTimeFormat("en-US", { timeZone: timezone });
      return timezone;
    }
  } catch {}
  return "Asia/Kolkata";
}

export function formatSessionDate(dateInput, timezone = "Asia/Kolkata") {
  if (!dateInput) return "TBD";
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return "Invalid date";
  return d.toLocaleDateString("en-IN", {
    timeZone: safeTz(timezone),
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatSessionTime(dateInput, timezone = "Asia/Kolkata") {
  if (!dateInput) return "";
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleTimeString("en-IN", {
    timeZone: safeTz(timezone),
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export function getTimezoneAbbr(dateInput, timezone = "Asia/Kolkata") {
  const tz = safeTz(timezone);
  const d = dateInput ? new Date(dateInput) : new Date();
  if (Number.isNaN(d.getTime())) return tz;
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      timeZoneName: "short",
    }).formatToParts(d);
    return parts.find((p) => p.type === "timeZoneName")?.value || tz;
  } catch {
    return tz;
  }
}

export function formatSessionTimeRange(startAt, endAt, timezone = "Asia/Kolkata") {
  if (!startAt) return "TBD";
  const startStr = formatSessionTime(startAt, timezone);
  const endStr = endAt ? formatSessionTime(endAt, timezone) : "";
  const abbr = getTimezoneAbbr(startAt, timezone);
  return endStr ? `${startStr} – ${endStr} ${abbr}` : `${startStr} ${abbr}`;
}

export function formatSessionDateTime(dateInput, timezone = "Asia/Kolkata") {
  if (!dateInput) return "TBD";
  const datePart = formatSessionDate(dateInput, timezone);
  const timePart = formatSessionTime(dateInput, timezone);
  const abbr = getTimezoneAbbr(dateInput, timezone);
  return `${datePart} · ${timePart} ${abbr}`;
}

/**
 * Formats a UTC Date/ISO string as "YYYY-MM-DDTHH:mm" in the specified IANA timezone
 * for HTML <input type="datetime-local">.
 */
export function toDatetimeLocalInTz(dateInput, timezone = "Asia/Kolkata") {
  if (!dateInput) return "";
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return "";
  const tz = safeTz(timezone);
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(d);
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return `${map.year}-${map.month}-${map.day}T${map.hour}:${map.minute}`;
}

/**
 * Converts a "YYYY-MM-DDTHH:mm" string interpreted in the specified IANA timezone
 * into a canonical UTC ISO string.
 */
export function zonedLocalToUtcIso(localValue, timezone = "Asia/Kolkata") {
  if (!localValue || typeof localValue !== "string") return "";
  const m = localValue.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!m) return "";
  const [, yr, mo, dy, hr, mn] = m;
  const tz = safeTz(timezone);
  const targetUtc = Date.UTC(Number(yr), Number(mo) - 1, Number(dy), Number(hr), Number(mn));

  const getOffsetMs = (utcMs) => {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: tz,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    }).formatToParts(new Date(utcMs));
    const p = Object.fromEntries(parts.map((x) => [x.type, Number(x.value)]));
    const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    return asUtc - utcMs;
  };

  // Two-pass adjustment handles DST boundaries accurately
  const guess = targetUtc - getOffsetMs(targetUtc);
  const refined = targetUtc - getOffsetMs(guess);
  return new Date(refined).toISOString();
}
