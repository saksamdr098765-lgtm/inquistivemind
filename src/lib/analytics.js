export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;

function cleanParams(params = {}) {
  const out = {};
  for (const [key, val] of Object.entries(params)) {
    if (val !== undefined && val !== null && val !== "") {
      out[key] = val;
    }
  }
  return out;
}

export const pageview = (url) => {
  if (typeof window === "undefined") return;
  window.gtag?.(
    "event",
    "page_view",
    cleanParams({
      page_path: url,
      page_location: window.location.href,
    })
  );
};

export const sendGaEvent = (eventName, params = {}) => {
  if (typeof window === "undefined" || !eventName) return;
  window.gtag?.("event", eventName, cleanParams(params));
};

export const event = ({ action, category, label, value, ...rest }) => {
  if (typeof window === "undefined" || !action) return;
  const payload = cleanParams({
    event_category: category,
    event_label: label,
    ...rest,
  });
  if (typeof value === "number" && Number.isFinite(value)) {
    payload.value = value;
  }
  window.gtag?.("event", action, payload);
};
