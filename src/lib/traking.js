import { sendGaEvent } from "./analytics";

function getPagePath() {
  if (typeof window === "undefined") return undefined;
  return window.location.pathname;
}

function buildMeta(ctaLocation, meta = {}) {
  return {
    cta_location: ctaLocation,
    page_path: meta.page_path || getPagePath(),
    service_slug: meta.service_slug,
    course_slug: meta.course_slug,
    audience: meta.audience,
  };
}

export const trackWhatsAppClick = (location, meta = {}) => {
  sendGaEvent("whatsapp_click", buildMeta(location, meta));
};

export const trackPhoneClick = (location, meta = {}) => {
  sendGaEvent("phone_call_click", buildMeta(location, meta));
};

export const trackBookDemo = (location = "book_demo", meta = {}) => {
  sendGaEvent("book_demo", buildMeta(location, meta));
};

export const trackFormStart = (formName, meta = {}) => {
  sendGaEvent("form_start", {
    form_name: formName,
    page_path: meta.page_path || getPagePath(),
    service_slug: meta.service_slug,
    course_slug: meta.course_slug,
    audience: meta.audience,
  });
};

export const trackFormStep = (formName, stepNumber, meta = {}) => {
  sendGaEvent("form_step", {
    form_name: formName,
    step_number: stepNumber,
    page_path: meta.page_path || getPagePath(),
    audience: meta.audience,
  });
};

export const trackGenerateLead = (formName, meta = {}) => {
  sendGaEvent("generate_lead", {
    form_name: formName,
    page_path: meta.page_path || getPagePath(),
    service_slug: meta.service_slug,
    course_slug: meta.course_slug,
    audience: meta.audience,
  });
};

export const trackSocialClick = (platform, meta = {}) => {
  sendGaEvent("social_click", {
    cta_location: platform,
    page_path: meta.page_path || getPagePath(),
  });
};

export const trackCourseClick = (courseSlug, location = "course_grid") => {
  sendGaEvent("course_click", {
    cta_location: location,
    course_slug: courseSlug,
    page_path: getPagePath(),
  });
};

export const trackSearchQuery = (query, category = "Search") => {
  sendGaEvent("search", {
    search_term: query,
    cta_location: category,
    page_path: getPagePath(),
  });
};

export const trackFormSubmit = (formName, status = "success", meta = {}) => {
  sendGaEvent("form_submit", {
    form_name: formName,
    form_status: status,
    page_path: meta.page_path || getPagePath(),
    audience: meta.audience,
  });
};

export const trackFilterSelect = (filterName, filterValue) => {
  sendGaEvent("filter_select", {
    filter_name: filterName,
    filter_value: filterValue,
    page_path: getPagePath(),
  });
};
