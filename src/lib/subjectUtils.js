const FRENCH_SLUG_PATTERN = /(^|[-/])(french|delf|tef|tcf)([-]|$)/i;
const TEACHER_SLUG_PATTERN = /tutor-jobs|become-a-tutor/i;

export function isFrenchEntity(item) {
  if (!item) return false;
  if (typeof item.subject === "string") {
    return /french|delf|tef|tcf/i.test(item.subject);
  }
  return FRENCH_SLUG_PATTERN.test(item.slug || "");
}

export function isTeacherEntity(item) {
  if (!item) return false;
  if (item.category === "teacher") return true;
  return TEACHER_SLUG_PATTERN.test(item.slug || "");
}

export function stripSiteBrand(title) {
  return (title || "").replace(/\s*\|\s*Inquisitive Mind Academy\s*$/i, "").trim();
}
