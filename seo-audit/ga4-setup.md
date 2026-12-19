> **⚠️ LIVE DEBUGVIEW STATUS: NOT TESTED YET**  
> Live GA4 DebugView verification on `/` -> `/contact` has not been tested on the deployed site yet. `RouteTracker` (`src/app/Components/tracking/RouteTracker.js`) has NOT been altered in Batch 7; run Section 3's DebugView check on the live site first to confirm whether **one** or **two** `page_view` events arrive after client navigation before changing `RouteTracker` or disabling browser history events in GA4 Enhanced Measurement.

# GA4 Event Taxonomy, Key Events & DebugView Verification Guide

**Updated:** 19 December 2026 (`seo/batch-6-tracking-conversion`)  
**Measurement ID Env Var:** `NEXT_PUBLIC_GA_ID` (`G-PBKT65W5NE` verified in current build)  
**PII Policy:** Zero personal data (no names, phone numbers, email addresses, or free-text messages) is sent to GA4. All events include only non-personal interaction context (`page_path`, `cta_location`, `service_slug`, `course_slug`, `audience`, `form_name`, `step_number`).

---

## 1. Event Taxonomy Sent to GA4 (`window.gtag("event", ...)`)

| Event Name | Helper (`src/lib/traking.js`) | Triggered When | Parameters Sent |
|---|---|---|---|
| **`generate_lead`** | `trackGenerateLead(formName, meta)` | Successful submission of `/find-tutor` (`StudentOnboarding`), `/become-a-tutor` (`BecomeTutor`), `/book-free-trial` (`BookFreeTrialClient`), `/about` (`BookingForm`), or `/tutors` (`BookingModal`). | `form_name`, `page_path`, `audience` (`student` \| `tutor`), `service_slug` / `course_slug` |
| **`whatsapp_click`** | `trackWhatsAppClick(location, meta)` | Click on any WhatsApp (`wa.me`) CTA across Footer, Home Roadmap Builder, `/contact`, `/book-free-trial`, Services (`Hero`, `ServiceCTA`, `ServiceOnlineClasses`, `ServicePricing`), Locations (`CTA`, `LocationHowToApply`), Blogs (`BlogCTA`), Onboarding success cards, and `MobileStickyBar`. | `cta_location`, `page_path`, `audience`, `service_slug` / `course_slug` |
| **`phone_call_click`** | `trackPhoneClick(location, meta)` | Click on any `tel:+919855293752` link across Footer, `/about` `BookingForm`, `/contact`, `/book-free-trial`, `ServicePricing`, `LocationHero`, `BlogSideBar`, and `MobileStickyBar`. | `cta_location`, `page_path`, `audience`, `service_slug` / `course_slug` |
| **`form_start`** | `trackFormStart(formName, meta)` | First user interaction/focus on `/book-free-trial`, `/find-tutor`, `/become-a-tutor`, `/about` `BookingForm`, or `BookingModal`. | `form_name`, `page_path`, `audience`, `service_slug` / `course_slug` |
| **`form_step`** | `trackFormStep(formName, stepNumber, meta)` | Advancing a step in `/find-tutor` or `/become-a-tutor`. | `form_name`, `step_number`, `page_path`, `audience` |
| **`book_demo`** | `trackBookDemo(location, meta)` | Tapping **Book trial class** in `MobileStickyBar` or submitting `BookingForm`. | `cta_location`, `page_path`, `audience`, `service_slug` |
| **`page_view`** | `RouteTracker` (`src/app/Components/tracking/RouteTracker.js`) | Client-side Next.js App Router navigation after initial load (initial `page_view` is sent once by `@next/third-parties/google` `<GoogleAnalytics />`). | `page_path`, `page_location` |
| `link_click` / `button_click` | `TrackedLink` / `TrackedButton` | Navigation / UI clicks (`value: Date.now()` removed). | `event_category`, `event_label`, `page_path` |
| `search` / `filter_select` / `course_click` / `social_click` | Existing helpers | Services search/tabs, Find Tutor pills, footer Instagram/WhatsApp icons. | `search_term`, `filter_name`, `filter_value`, `course_slug`, `cta_location`, `page_path` |

---

## 2. Recommended GA4 Admin **Key Events** (Conversions)

In **GA4 Admin -> Data display -> Events / Key events**, mark these **3** events as Key Events:

1. **`generate_lead`** — Primary conversion (tracks form completions across `/find-tutor`, `/become-a-tutor`, `/book-free-trial`, and `/about`). Use a GA4 Audience or Custom Event/Comparison filtered by `audience = student` vs `audience = tutor` so student enquiries and tutor applications stay separated in reporting.
2. **`whatsapp_click`** — Secondary / High-intent messaging lead (direct WhatsApp enquiries).
3. **`phone_call_click`** — Secondary / Direct phone call intent (`tel:+919855293752` taps).

### Recommended Custom Dimensions (GA4 Admin -> Custom definitions)
Register these event-scoped custom dimensions within 24–48 hours so parameters appear in standard GA4 Explorations:
- `cta_location`
- `form_name`
- `audience`
- `service_slug`
- `course_slug`
- `step_number`

### Important Enhanced Measurement Setting (Prevent Double SPA `page_view`)
Because `RouteTracker` explicitly sends `page_view` on client-side App Router navigations after initial load:
- In **GA4 Admin -> Data streams -> Web stream -> Enhanced measurement -> Page views (gear icon)**, **uncheck "Page changes based on browser history events"** so GA4 does not count a second automatic `history.pushState` `page_view` alongside `RouteTracker`.

---

## 3. How to Verify Events in GA4 **DebugView**

1. Install Google's **Google Analytics Debugger** Chrome extension (or append `?_ga_debug=1` / enable Preview via Google Tag Assistant at `https://tagassistant.google.com/`).
2. Open **GA4 -> Admin -> Data display -> DebugView** in another browser tab and select your debug device in the top-left dropdown.
3. Load `https://www.inquistivemindacademy.com/`:
   - Confirm **1** initial `page_view` appears (not 2).
   - Click a navigation link (e.g., **Services** or **Contact Us**) -> confirm **1** `page_view` fires for the destination `page_path`.
4. Test Phone & WhatsApp tracking:
   - Click a Call (`tel:+919855293752`) button in Footer, `/contact`, `/services/online-maths-tutor`, or `MobileStickyBar` -> verify `phone_call_click` shows `cta_location` and `page_path`.
   - Click a WhatsApp button on a Service, Location, or Blog CTA -> verify `whatsapp_click` shows `cta_location`, `service_slug`, and `page_path`, and inspect the opened `wa.me` draft message contains only page context (`"Hi, I'm interested in ... I found you at ..."`).
5. Test Lead Forms (`/book-free-trial`, `/find-tutor`, `/become-a-tutor`):
   - Interact with the first input/option -> verify `form_start` fires **once**.
   - Advance steps on `/find-tutor` / `/become-a-tutor` -> verify `form_step` increments.
   - Submit -> verify `generate_lead` fires with `form_name`, `audience`, and zero personal data (no `name`, `phone`, or `email` parameters visible in DebugView).
