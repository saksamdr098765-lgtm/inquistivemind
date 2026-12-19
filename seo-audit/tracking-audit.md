# GA4 & Conversion Tracking Audit (Report Only)

**Audit Date:** 19 December 2026  
**Scope:** Inspect GA4 setup, custom event helpers, WhatsApp/phone click tracking, form start/submit/confirmation states across `/find-tutor`, `/book-free-trial`, `/become-a-tutor`, `/contact`, and conversion components. **No tracking code was modified in Batch 5.**

---

## 1. Current Analytics Infrastructure

| File & Lines | Role & Current Behaviour | Issues / Risks |
|---|---|---|
| `src/app/layout.js:8,195` | Loads Next.js `<GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />`. | Depends on `NEXT_PUBLIC_GA_ID` env var; unverified whether set in production. |
| `src/lib/analytics.js:1-24` | `pageview(url)` calls `window.gtag?.("config", GA_MEASUREMENT_ID, { page_path: url })`; `event({ action, category, label, value })` calls `window.gtag?.("event", action, ...)`. | Does not fall back or guard against `undefined` `GA_MEASUREMENT_ID`. |
| `src/app/Components/tracking/RouteTracker.js:7-18` | `useEffect` fires `pageview(url)` on `[pathname, searchParams]` change. | Fires on initial mount right after `<GoogleAnalytics>` already runs `gtag("config", gaId)`, risking **duplicate initial `page_view`**. |
| `src/lib/traking.js:1-65` | Defines 8 helpers: `trackWhatsAppClick`, `trackPhoneClick`, `trackBookDemo`, `trackSocialClick`, `trackCourseClick`, `trackSearchQuery`, `trackFormSubmit`, `trackFilterSelect`. | Filename typo (`traking.js`). Events use legacy UA `event_category` / `event_label` params without GA4 structured parameters (`lead_type`, `page_location`, `cta_location`). |
| `src/app/Components/tracking/TrackedLink.js:15-29` <br> `src/app/Components/tracking/TrackedButton.js:14-28` | Fires `gtag("event", "link_click" / "button_click", { ..., value: Date.now() })`. | Passes **`Date.now()`** (`~1.7e12` epoch ms) as `value`, corrupting numeric GA4 `value` sums if ever aggregated. |

---

## 2. Conversion Event Audit by Action

### A. WhatsApp Clicks (`wa.me`)

| Page / Component | Exact File & Line(s) | Tracked? | Event Fired / Missing |
|---|---|---|---|
| About Booking Form | `src/app/about/components/BookingForm.js:37-43` | **Yes** | `trackBookDemo`, `trackWhatsAppClick("book-demo-form")`, `trackFormSubmit` |
| Footer WhatsApp Social Icon | `src/app/Components/Footer.js:184` | **Partial** | `trackSocialClick("WhatsApp")` (fires `social_click`, NOT `whatsapp_click`) |
| Footer Enroll WhatsApp Button | `src/app/Components/Footer.js:107` | **No** | Raw `<a href="https://wa.me/...">` — **untracked** |
| Home `InteractiveRoadmapBuilder` | `src/app/Components/home/InteractiveRoadmapBuilder.js:488` | **No** | Raw `<a href="https://wa.me/...">` — **untracked** |
| `/book-free-trial` (Submit & Bottom CTAs) | `src/app/book-free-trial/BookFreeTrialClient.js:66-68,78,256` | **No** | Opens `wa.me` via `window.open` and `<a href>` — **untracked** |
| `/contact` WhatsApp Button | `src/app/contact/page.js:32` | **No** | Raw `<a>` — **untracked** |
| `/services/[slug]` CTAs (`Hero`, `ServiceCTA`, `ServiceOnlineClasses`, `ServicePricing`) | `src/app/services/[slug]/components/Hero.js:17`, `ServiceCTA.js:27`, `ServiceOnlineClasses.js:78`, `ServicePricing.js:58-59` | **No** | All 4 service WhatsApp buttons are raw `<a>` links — **untracked** |
| `/locations/[slug]` CTAs (`CTA`, `LocationHowToApply`) | `src/app/locations/[slug]/components/CTA.js:29`, `LocationHowToApply.js:74` | **No** | Both location WhatsApp CTAs are raw `<a>` links — **untracked** |
| `/blogs/[slug]` CTAs (`BlogCTA`) & Side Share | `src/app/blogs/[slug]/components/BlogCTA.js:24,81`, `ShareButton.js:75` | **No** | Raw `<a>` links — **untracked** |
| `/find-tutor` & `/become-a-tutor` Success Cards | `src/app/find-tutor/components/StudentSuccess.js:38`, `src/app/become-a-tutor/components/TutorSuccess.js:41` | **No** | Post-submit WhatsApp handoff buttons are raw `<a>` links — **untracked** |
| Tutor Sheet & Booking Modal (`/tutors`) | `src/components/tutors/BookingModal.jsx:61`, `TutorSheet.jsx:49` | **No** | Uses `window.open` — **untracked** |

### B. Phone Clicks (`tel:`)

| Page / Component | Exact File & Line(s) | Tracked? | Defect / Issue |
|---|---|---|---|
| Footer Phone Button | `src/app/Components/Footer.js:247-258` | **Tracked, NOT Dialable** | `<TrackedButton onClick={() => trackPhoneClick(phone)}>` is a `<button>` with **no `<a href="tel:...">`** — clicking logs an event in GA4 without calling! |
| About Demo Form Phone Button | `src/app/about/components/BookingForm.js:108-116` | **Tracked, NOT Dialable** | `<button onClick={() => trackPhoneClick(phone)}>` has **no `tel:` href** — dead dialer button! |
| `/contact` Direct Phone Link | `src/app/contact/page.js:31,94-99` | **No** | Valid `tel:` href, **untracked** |
| `/book-free-trial` Direct Call Card | `src/app/book-free-trial/BookFreeTrialClient.js:266` | **No** | Valid `tel:` href, **untracked** |
| `/services/[slug]` Call Counseling Desk | `src/app/services/[slug]/components/ServicePricing.js:69` | **No** | Valid `tel:` href, **untracked** |
| `/locations/[slug]` Call Direct | `src/app/locations/[slug]/components/Hero.js:54` | **No** | Valid `tel:` href, **untracked** |
| `/blogs/[slug]` Sidebar Call CTA | `src/app/blogs/[slug]/components/BlogSideBar.js:129` | **No** | Valid `tel:` href, **untracked** |

### C. Forms, Funnel Starts, Submissions & Confirmation States

| Flow & File | Form Start Tracked? | Submit Success Tracked? | Confirmation State & Trackability |
|---|---|---|---|
| **`/find-tutor`** (`src/app/find-tutor/components/StudentOnboarding.js:143-153` -> `StudentSuccess.js`) | **No** (Step 0->1 has no `form_start`) | **Yes** (`L146`: `trackFormSubmit("Find Tutor Student Lead", "success")`) | Switches inline React state (`setStep(8)`) rendering `StudentSuccess.js` (`"QUEST COMPLETE • VICTORY!"` + Requirement ID + WhatsApp CTA). **No dedicated `/thank-you` route/URL change**, so Google Ads URL-based conversion triggers or GA4 page-path goals cannot fire. |
| **`/become-a-tutor`** (`src/app/become-a-tutor/components/BecomeTutor.js:122-135` -> `TutorSuccess.js`) | **No** | **Yes** (`L125`: `trackFormSubmit("Tutor Application Lead", "success")`) | Inline `setStep(8)` rendering `TutorSuccess.js`. **No URL change / thank-you page.** Step validation errors are not sent to GA4. |
| **`/book-free-trial`** (`src/app/book-free-trial/BookFreeTrialClient.js:50-71,80-105`) | **No** | **No** (**Zero events fired**) | Validates form locally, opens `wa.me` in a new tab (`L68`), and flips inline state `setIsSuccess(true)` (`"Trial Class Request Submitted!"`). **Does not fire `trackFormSubmit`, `trackBookDemo`, or `trackWhatsAppClick`**, and has no URL change. |
| **`/about` BookingForm** (`src/app/about/components/BookingForm.js:34-46`) | **No** | **Yes** (`L41-43`) | Fires `trackBookDemo`, `trackWhatsAppClick`, and `trackFormSubmit`, then opens WhatsApp (`window.open`). No thank-you state or `/thank-you` route. |
| **`/contact`** (`src/app/contact/page.js`) | N/A (no form on page) | **No** | Clicks on phone (`L95`), WhatsApp (`L32`), `/find-tutor` (`L129`), `/book-free-trial` (`L136`) are plain `<a href>` / `<Link>` with no GA4 events. |
| **`BookingModal` (`/tutors`)** (`src/components/tutors/BookingModal.jsx:34-62`) | **No** | **No** | Simulated local timeout + inline `isSubmitted` state (`L44`) + WhatsApp confirmation (`L61`) with no GA4 tracking. |

---

## 3. Recommended GA4 Event Taxonomy (For Later Implementation Batch)

1. **`generate_lead`** (GA4 recommended event — Primary Conversion): Fire on successful API submission of `/find-tutor` (`lead_type: "student_tutor_request"`), `/become-a-tutor` (`lead_type: "tutor_application"`), `/book-free-trial` (`lead_type: "trial_request"`), and `/about` demo form, **plus** navigate to or emit virtual pageview `/find-tutor/thank-you` / `/become-a-tutor/thank-you` (marked `noindex`) if URL-based Google Ads attribution is needed.
2. **`whatsapp_click`**: Fire on every `wa.me` link and `window.open` across `ServiceCTA`, `ServiceHero`, `ServiceOnlineClasses`, `ServicePricing`, `LocationCTA`, `LocationHowToApply`, `BlogCTA`, `BlogSideBar`, `Footer`, `InteractiveRoadmapBuilder`, `BookFreeTrialClient`, `StudentSuccess`, `TutorSuccess`, `contact/page.js`, passing `{ cta_location, page_path, page_type }`.
3. **`phone_call_click`**: Fix `Footer.js:247` and `BookingForm.js:108` to real `<a href="tel:+919855293752">` tags, and fire `phone_call_click` consistently across `/contact`, `/book-free-trial`, `ServicePricing`, `LocationHero`, and `BlogSideBar`.
4. **`form_start`**: Fire once per session when a user begins Step 1 (or first input focus) on `/find-tutor`, `/become-a-tutor`, and `/book-free-trial` to measure step-level drop-off (`form_step_complete` on steps 1–7 for multi-step onboarding).
5. **Cleanup fixes**: Fix `RouteTracker.js` double initial `page_view` with `<GoogleAnalytics />`, replace `value: Date.now()` in `TrackedLink.js` / `TrackedButton.js` (omit `value` or set `1`), and optionally set `NEXT_PUBLIC_GA_ID` verification in Vercel dashboard.
