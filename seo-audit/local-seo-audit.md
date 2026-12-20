# Local SEO Audit — Tricity (Chandigarh, Mohali, Panchkula, Zirakpur) & Pan-India

---

## 1. Confirmed Business Identity, Address & Service-Area Analysis

- **Business Name:** Inquisitive Mind Academy (`SITE_CONFIG.name`)
- **Phone / WhatsApp:** `+91 98552 93752` / `919855293752` (consistent across `siteConfig.js`, `Footer.js`, `locations.js`, and all UI components)
- **Email:** `inquisitivemindacademy@gmail.com`
- **Physical Street Address:** **NONE CONFIRMED.** `locations.js:110` explicitly states: *"We do not have a walk-in center or physical office."* `CourseJsonLd.js:7` states: *"Service-area business; NO street address anywhere."* `Footer.js:268` states: *"India • Live Online Classes & Doorstep Tutoring across Tricity."*
- **Action:** **NEEDS CLIENT CONFIRMATION** — Confirm whether the business operates strictly as a **Service-Area Business (SAB)** with no walk-in storefront. If yes:
  - Do **not** add a fake `PostalAddress` or `LocalBusiness` street address to schema or Google Business Profile (GBP).
  - Use `EducationalOrganization` with explicit `areaServed` (`Chandigarh`, `Mohali`, `Panchkula`, `Zirakpur`, `India`) in JSON-LD, and configure GBP as a hidden-address Service-Area Business serving the Tricity + Online across India.

---

## 2. NAP Consistency & Local Signal Issues

1. **Operating Hours Mismatch:**
   - `Footer.js:254`: `Mon–Sat, 9:00 AM – 8:00 PM`
   - `locations.js:12,141` (`french-classes-mohali`, `zirakpur`): `Mon - Sat: 09:00 AM - 07:00 PM | Live Online Batches: 07:00 AM - 10:00 PM IST`
   - Must unify hours across Footer, Locations, and GBP.
2. **No Dedicated Contact Page:** `/contact` returns `404`.
3. **`SITE_CONFIG` vs `layout.js` Local Mismatch:** `siteConfig.js` was updated to include Maths, English, French across Chandigarh, Mohali, Panchkula, Zirakpur, and Online across India, **but `src/app/layout.js:17-44,182` still contains French-only descriptions and mentions `Ludhiana`? (Wait: `layout.js:38-43` mentions Chandigarh, Mohali, Panchkula, Zirakpur; `Ludhiana` was removed from `siteConfig.js`, though GSC shows `kharar` and `new chandigarh` queries appearing!).**
4. **Wrong Area Label on `/locations` Hub:** Title says `"Online Classes & Home Tutoring Across Tricity & Punjab"` (`src/app/locations/page.js:7`), even though Panchkula is in Haryana and Chandigarh is a UT, and there are no Punjab pages outside Mohali/Zirakpur.

---

## 3. Location Pages & Doorway-Page Risk Audit

| Location URL | City | Type | Doorway / Overlap Risk | Issues Found |
|---|---|---|---|---|
| `/locations/french-classes-mohali` | Mohali | Language (Online-only) | **High (55.3% 5-gram similarity with Zirakpur)** | `isOnlineOnly: true` yet `LocationBriefOverview.js:10` says `"Personalized 1-on-1 home tutoring across Mohali"`; repeats boilerplate `whyChoose`, `features`, `faq` with city name swapped. Gets **6 clicks / 987 imp (0.61% CTR, pos 7.79)**. |
| `/locations/french-classes-zirakpur` | Zirakpur | Language (Online-only) | **High (55.3% similarity with Mohali)** | Virtually a city-swap of `french-classes-mohali` (`LocationBriefOverview` & `whyChoose` nearly identical). Gets **0 clicks / 64 imp (pos 6.75)**. |
| `/locations/french-classes-panchkula` | Panchkula | Language (Online-only) | **Medium** | Better differentiated (`School & Adult Batches` title), but `LocationCourses.js` & `LocationOtherServices.js` still inject broken course durations and tutor-job ads. Gets **1 click / 48 imp (pos 7.33)**. |
| `/locations/delf-classes-mohali` | Mohali | Exam Prep (Online-only) | **High Cannibalization** | Competes directly with `/locations/french-classes-mohali` and `/services/delf-coaching-chandigarh` (`0 clicks / 43 imp, pos 15.91`). |
| `/locations/home-tuition-mohali` | Mohali | School + Language Home Tuition | **Medium (Template Leakage)** | `LocationBriefOverview.js:9,35` & `LocationCourses.js:21` inject `"certified French faculty"`, `"DELF/TEF Canada"`, and `"Popular French Courses"` onto a general Class 1–12 home tuition page! Also `LocationOtherServices.js` embeds 4 tutor-job ads. |
| `/locations/home-tuition-panchkula` | Panchkula | School + Language Home Tuition | **Medium (Template Leakage)** | Same French template leakage + tutor-job dilution (`LocationOtherServices.js`). Gets **1 click / 75 imp (pos 16.11)**. |
| `/locations/home-tutor-jobs-mohali` | Mohali | Tutor Recruitment | **Medium (Template Leakage)** | `LocationBriefOverview.js` & `LocationCourses.js` treat it like a student French course page! Gets **5 clicks / 152 imp (pos 9.62)**. |

### Missing Local Coverage Gaps (Verified)
- **Zirakpur Home Tuition (`home-tuition-zirakpur`):** Missing! Only `french-classes-zirakpur` exists.
- **Chandigarh Location Page vs Service Page:** `/services/home-tutor-chandigarh` covers Chandigarh, while Mohali & Panchkula live under `/locations/home-tuition-*`. Ensure clear hub linking on `/locations` instead of creating duplicate `/locations/home-tuition-chandigarh`.
- **Kharar & New Chandigarh:** GSC already shows `french classes in kharar` (3 imp, pos 10) and `new chandigarh` (1 imp, pos 8). Rather than creating thin doorway pages, incorporate Kharar & New Chandigarh organically within Mohali's service-area content (confirming whether tutors cover them!).
- **Missing Program Pages Promoted on Homepage/About (`BentoFeaturesSection.js:164`, `InteractiveRoadmapBuilder.js:128`, `about/components/Hero.js:59`):** Homepage and About promote **IELTS Preparation** and **Goethe German / Spanish / Italian**, yet **zero** dedicated `/services/ielts-*` or `/services/german-*` pages exist! (Confirm with client if active tutors actually exist before creating or removing!)

---

## 4. High-Value Local Content Recommendations (Replacing Doorway Swaps)

To eliminate doorway-page risk, replace generic boilerplate on each Tricity page with genuine local utility:
- **Chandigarh (`/services/home-tutor-chandigarh`, `/services/maths-science-tutor-chandigarh`):** Sector clusters covered (e.g., Sectors 1–20, 21–38, 40–47, Manimajra), local CBSE/ICSE school calendar alignment (mentioning boards/streams without implying school affiliation), nearest Alliance Française Chandigarh & authorized TEF/TCF/DELF exam center logistics (e.g., Sector 36A Alliance Française Chandigarh — verify address/schedule directly with AF Chandigarh before publishing).
- **Mohali (`/locations/home-tuition-mohali`, `french-classes-mohali`):** Phase-wise & Sector 62–71 / Aerocity / Kharar / New Chandigarh home-visit feasibility (traffic/evening slot notes), PSEB + CBSE + ICSE coverage, and why Mohali learners take online French/DELF vs home school tuition.
- **Panchkula (`/locations/home-tuition-panchkula`, `french-classes-panchkula`):** Sector-wise home-visit availability (Sectors 2–21, MDC, Pinjore/Kalka feasibility — confirm with client), HBSE + CBSE + ICSE support.
- **Zirakpur (`french-classes-zirakpur` + prospective `home-tuition-zirakpur` if confirmed):** VIP Road, Dhakoli, Baltana, Peer Muchalla home-visit coverage vs live online convenience for commuters.

---

## 5. Google Business Profile (GBP) & Local Citations Checklist

*(Verify whether a GBP listing already exists — `NEEDS CLIENT CONFIRMATION`)*
1. **Profile Type:** Set up as a **Service-Area Business (SAB)** (hide street address if operating remotely/home-matching with no walk-in office).
2. **Primary Category:** `Tutoring Service` (or `Private Tutor`); **Secondary Categories:** `Language School`, `French Language School`, `Educational Consultant`.
3. **Service Areas:** Chandigarh, Sahibzada Ajit Singh Nagar (Mohali), Panchkula, Zirakpur (plus Kharar if confirmed).
4. **Services List:** Separate Student Services (Home Tutor Class 1–12, Online Maths Tutor Class 6–12, Spoken English, French Classes, DELF Prep, TEF/TCF Canada Prep) — do **not** list Tutor Recruitment jobs as GBP customer services.
5. **Business Description (750 chars):** Clear, keyword-natural summary covering live online + Tricity home tutoring, boards (CBSE/ICSE/PSEB/HBSE), French (DELF/TEF/TCF), and free trial evaluation.
6. **GBP Attributes & Links:** Phone `+91 98552 93752`, website `https://www.inquistivemindacademy.com/`, appointment link `/book-free-trial`, consistent hours (`Mon–Sat`).
7. **Photos & Posts:** Real teaching setup screenshots, digital whiteboard lesson previews, verified classroom/study visuals (no stock watermarks), weekly GBP Posts linking to new guides/services.
8. **Review Generation Process:** After a student completes 4+ weeks or an exam attempt, send a direct Google review link asking parents/learners to mention the **subject, class/exam, and city/sector** (never incentivize or fabricate reviews).
9. **Local Citations:** Ensure identical Name, Phone (`+91 98552 93752`), URL (`https://www.inquistivemindacademy.com`), and SAB area on Justdial, Sulekha, UrbanPro (brand profile if applicable), IndiaMART/Shiksha/Clutch/Bing Places/Apple Business Connect.
