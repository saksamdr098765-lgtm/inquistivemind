import SITE_CONFIG from "../siteConfig";

export const services = [
  // ==========================================
  // STUDENT SERVICES (Courses & Exam Prep)
  // ==========================================

{
    slug: "french-classes-chandigarh",
    category: "student",
    targetAudience: "For Students & Beginners",
    ctaType: "enroll",
    title: "French Classes in Chandigarh & Live French Tuition Online",
    subtitle: "Home & Online French Batches — Beginner to Advanced, Near You",
    description:
      "Learn French with an experienced French tutor online or home tuition near you. Small batches, DELF/DALF-trained faculty, and flexible timings — for kids, exam preparation, and working professionals.",
    coverImage:
      "/services/french-classes-chandigarh/cover.webp",

    trustBadges: [
      "French Tutor Online & Home Visits",
      "DELF/DALF-Trained Faculty",
      "Free Trial Class Included",
      "French Tuition Near Me",
    ],

    briefOverview: {
      summary:
        "Learn conversational French, prepare for school board exams, or work toward DELF, TEF, or TCF certification with structured, level-by-level batches taught by our DELF/DALF-trained faculty. Whether you prefer a French tutor near me for home tuition or live French tuition online, we offer the same quality curriculum either way.",
      highlights: [
        "Structured curriculum from beginner (A1) through advanced (C1/C2)",
        "Exam-focused coaching for DELF, TEF Canada, and TCF Canada",
        "Home tuition near you across Chandigarh, Mohali & Panchkula, or live online from anywhere",
        "Free trial class before you commit to a batch",
      ],
    },

    quickInfo: {
      duration: "Flexible — Batches Run Ongoing",
      mode: "Home Tuition & Live French Tuition Online",
      level: "A1 to C2 (All Levels)",
      batchSize: "6–10 Students (or 1-on-1)",
      certification: "DELF / TEF / TCF Exam Prep Available",
    },

    howItWorks: [
      {
        step: "01",
        title: "Share Your Requirement",
        desc: "Tell us your goal — conversational French, school exams, or DELF/TEF/TCF — and whether you prefer home tuition near me or a French tutor online.",
      },
      {
        step: "02",
        title: "Get Matched With a Tutor",
        desc: "We match you with a French faculty member suited to your level, and share available batch timings.",
      },
      {
        step: "03",
        title: "Start With a Free Trial Class",
        desc: "Attend a free trial session — at home or online — before confirming your batch and fee plan.",
      },
    ],

    whatsCovered: [
      {
        title: "Spoken French & Conversation",
        desc: "Daily conversation practice, accent training, and role-plays for practical, spoken fluency.",
      },
      {
        title: "School & Board Exam Support",
        desc: "French coaching aligned with school curriculum for students preparing for class exams.",
      },
      {
        title: "DELF, TEF & TCF Exam Prep",
        desc: "Structured exam-focused batches for study-abroad, immigration, or certification goals.",
      },
      {
        title: "Beginner to Advanced Levels",
        desc: "Batches across A1 through C2, so you can start from scratch or continue from your current level.",
      },
    ],

    whyChooseUs: [
      {
        title: "Founder-Led French Faculty",
        desc: "Classes are taught and reviewed by our own experienced, DELF/DALF-trained French faculty.",
      },
      {
        title: "French Tutor Near Me & Online",
        desc: "Flexible options: book home visits in Chandigarh, Mohali & Panchkula or learn with a DELF/DALF-trained French tutor online.",
      },
      {
        title: "Small Batches, Real Attention",
        desc: "Batches are capped small so every student gets speaking practice and direct feedback every session.",
      },
    ],

    pricing: {
      planName: "French Classes — Home & Online",
      fee: "Contact for Fee Plan",
      originalFee: "",
      duration: "Monthly / Per-Level Batches",
      includes: [
        "Home Tuition or Live Online Classes",
        "Study Material & Progress Assessments",
        "Free Trial Class",
        "Flexible Batch Timings",
      ],
      discountNote: "Fees vary by mode (home, online, group) and level. See our full fees guide for a detailed breakdown.",
      pricePageLink: "/blogs/french-classes-fees-in-chandigarh-cost-guide",
      pricePageTitle: "View French Classes Fees Guide",
    },

    tutorCallout: {
      title: "Are You an Experienced French Tutor?",
      description: "Join Inquisitive Mind Academy's tutor network. Get matched with students across Chandigarh, Mohali, and online.",
      buttonText: "Apply as a Tutor",
      link: "/services/french-tutor-jobs-chandigarh",
    },

    faq: [
      {
        question: "Are there French classes near me in Chandigarh?",
        answer:
          "Yes — we offer French classes across Chandigarh, including home tuition and live online batches, so there's a near-me option whether you prefer in-person or remote learning.",
      },
      {
        question: "How can I find a French tutor online?",
        answer:
          "Inquisitive Mind Academy offers 100% live interactive French tuition online with DELF/DALF-trained faculty for all levels (A1 to C2) and exam prep.",
      },
      {
        question: "Are there French tuition near me options available for home visits?",
        answer:
          "Yes, our home tuition covers Chandigarh, Mohali, and Panchkula. If you prefer learning remotely, live online classes are available worldwide.",
      },
      {
        question: "Where can I learn French in Chandigarh?",
        answer:
          "You can learn French in Chandigarh through our home tuition batches or live online classes, taught by DELF/DALF-trained faculty, with structured levels from A1 through C2.",
      },
      {
        question: "Is French tuition available fully online, not just near me?",
        answer:
          "Yes, our live French tuition online is open to learners anywhere, not just Chandigarh — the same curriculum and faculty apply whether you join in person or online.",
      },
      {
        question: "Is there a free French tutor or trial class available?",
        answer:
          "We offer a free trial class so you can experience our teaching style before enrolling — a live session with an actual faculty member, not a pre-recorded video.",
      },
      {
        question: "Which are the best French classes in Chandigarh?",
        answer:
          "We focus on small batch sizes, DELF/DALF-trained faculty, and a clear level-by-level curriculum (A1 to C2), with both home and online options — so you get personal attention rather than a large, generic classroom.",
      },
      {
        question: "How much do classes cost?",
        answer:
          "French class fees depend on your level, batch format (1-on-1 or small group), and mode (live online across India or home tuition in the Tricity). Contact us for current fees — every batch starts with a free trial class.",
      },
      {
        question: "Do you offer French classes in Chandigarh Sector 36 or nearby sectors?",
        answer:
          "Yes, our home tuition coverage includes Sector 36 and other Chandigarh sectors. Live online classes are also available if a home tutor isn't available in your exact area.",
      },
      {
        question: "Do you offer French classes in Panchkula?",
        answer:
          "Yes, our home tuition coverage extends to Panchkula alongside Chandigarh and Mohali. Live online classes are also available if you're outside our home-tuition area.",
      },
      {
        question: "How is this different from Alliance Française Chandigarh?",
        answer:
          "Alliance Française is a large institutional language center. We offer smaller batch sizes with more personal attention, plus home tuition — an option Alliance Française doesn't typically provide — alongside live online classes.",
      },
      {
        question: "What is the fastest way to learn spoken French?",
        answer:
          "Consistent, structured practice with a real tutor beats app-only learning — our batches focus on daily conversation drills, accent training, and role-plays from the first level.",
      },
    ],

relatedServices:[
  "delf-coaching-chandigarh",
  "tef-canada-coaching-chandigarh",
  "tcf-canada-coaching-chandigarh",
],
    areasWeServe: [
      { city: "Chandigarh", center: "Home Tuition & Online Batches", href: "/services/french-classes-chandigarh" },
      { city: "Mohali", center: "Phase 3B2 to Sector 70 & Kharar", href: "/locations/french-classes-mohali" },
      { city: "Panchkula", center: "All Sectors (Online & Home)", href: "/locations/french-classes-panchkula" },
      { city: "Zirakpur", center: "VIP Road, Dhakoli & Baltana", href: "/locations/french-classes-zirakpur" },
    ],

    relatedBlogs: [
      "french-classes-fees-in-chandigarh-cost-guide",
      "what-is-tef-tcf-exam-comparison-scores-fees",
    ],

    finalCta: {
      title: "Start Learning French Today",
      description:
        "Book a free trial class, evaluate your starting level, and get matched with a French tutor near you — home or online.",
      buttonText: "Book Free Trial Class",
      whatsappMsg: "Hi Inquisitive Mind Academy! I want to book a free trial class for French tuition online/home.",
    },

    seo: {
    title: "French Classes in Chandigarh — Online & Home Tutors",
description:
  "Learn French in Chandigarh or live online with 1-on-1 or small batches for school exams, DELF, TEF and TCF Canada prep. Book a free trial class today.",
  keywords: [
        "French tutor online",
        "French tuition online",
        "French tutor near me",
        "French tuition near me",
        "French classes Chandigarh",
        "French classes near me",
        "Learn French in Chandigarh",
        "Best French classes in Chandigarh",
        "French classes in Chandigarh with fees",
        "French classes in Chandigarh Sector 36",
        "French classes Panchkula",
        "Alliance Française Chandigarh",
      ],
    },
  },
  {
    slug: "tcf-canada-coaching-chandigarh",
    category: "student",
    targetAudience: "For Canada PR & Immigration Aspirants in Chandigarh",
    ctaType: "enroll",
title: "TCF Canada Coaching Chandigarh | Inquisitive Mind Academy",
    subtitle: "Structured TCF Canada Preparation for Express Entry, PR & CRS Points — Live Online Classes for Chandigarh Students",
    description:
      "Join TCF Canada coaching for Chandigarh students with Inquisitive Mind Academy. Expert-led live online batches covering Listening, Speaking, Reading & Writing, mock tests, and a personalized study plan to help you hit your target CLB score for Canada PR.",
    coverImage:
      "/services/tcf-canada-coaching-chandigarh/cover.webp",

    trustBadges: [
      "100% Live Online Classes",
      "Mock Tests Included",
      "DELF/DALF-Trained Faculty",
      "Small Batch Sizes (6–10 Students)",
    ],

    briefOverview: {
      summary:
        "Searching for TCF Canada coaching near you in Chandigarh? Inquisitive Mind Academy offers structured, exam-focused TCF Canada preparation through live online batches for students across Chandigarh, Mohali, Panchkula, and Zirakpur — whether you're targeting Express Entry CRS points, a study permit, or Canadian citizenship. Our trainers focus on all four TCF modules with regular mock tests so you walk into the exam center knowing exactly what to expect.",
      highlights: [
        "Dedicated TCF Canada batches — not a generic French class repurposed for exam prep",
        "Live online classes accessible from anywhere in Chandigarh and the wider Tricity area",
        "Regular full-length mock tests with detailed score feedback",
        "Guidance on registration, exam centers, and CLB score targets for your PR goals",
      ],
    },

    quickInfo: {
      duration: "4 Months (Standard Track) / 2 Months (Crash Course)",
      mode: "100% Live Online",
      level: "A1 to C2 — Based on Your Target CLB Score",
      batchSize: "6–10 Students",
      certification: "Live TCF Canada Exam-Format Coaching",
    },

    howItWorks: [
      {
        step: "01",
        title: "Free Level Assessment",
        desc: "Take a quick diagnostic to identify your current French level and the CLB score you're realistically targeting.",
      },
      {
        step: "02",
        title: "Join Your Batch",
        desc: "Get placed in a live online batch matched to your level and preferred timing.",
      },
      {
        step: "03",
        title: "Structured TCF Preparation",
        desc: "Work through Listening, Reading, Speaking, and Writing modules with weekly progress checks and mock tests.",
      },
      {
        step: "04",
        title: "Exam Booking Support",
        desc: "Get guidance on registering at your nearest TCF Canada test center and choosing the right exam date.",
      },
    ],

    whatsCovered: [
      {
        title: "All Four TCF Canada Modules",
        desc: "Focused practice on Listening Comprehension, Reading Comprehension, Speaking, and Writing — matched to the exam's actual format.",
      },
      {
        title: "Full-Length Mock Tests",
        desc: "Simulated TCF Canada mock tests under timed conditions, with detailed feedback on your CLB-equivalent score.",
      },
      {
        title: "CLB Score Targeting",
        desc: "Preparation mapped directly to your required CLB level — whether that's CLB 7 for a solid CRS boost or CLB 9 for maximum points.",
      },
      {
        title: "Speaking & Writing Feedback",
        desc: "One-on-one correction for the two modules most students struggle to self-assess.",
      },
    ],

    whyChooseUs: [
      {
        title: "Built for Chandigarh Students",
        desc: "Live online batches timed and structured specifically for students across Chandigarh and the Tricity area — no commute needed.",
      },
      {
        title: "Exam-Focused, Not Generic",
        desc: "Our TCF batches are built specifically around the exam format, not a general spoken French course.",
      },
      {
        title: "Experienced French Faculty",
        desc: "Learn from DELF/DALF-trained trainers with a decade of teaching experience across adult and exam-prep learners.",
      },
      {
        title: "Flexible Batch Timings",
        desc: "Weekday, weekend, and evening batches available for working professionals and students alike.",
      },
    ],

    pricing: {
      planName: "TCF Canada Coaching Fee",
      fee: "Contact for Current Batch Fees",
      originalFee: "",
      duration: "Per Course (4 Months) or Crash Course (2 Months)",
      includes: [
        "All 4 Module Training (Listening, Reading, Speaking, Writing)",
        "Full-Length Mock Tests",
        "Personalized Study Plan",
        "Exam Registration Guidance",
      ],
      discountNote: "Fees vary by batch type and duration. Message us for current pricing and available slots.",
      pricePageLink: "/services/tcf-canada-coaching-chandigarh",
      pricePageTitle: "Contact Us for Current Fees & Batch Availability",
    },

    // tutorCallout: {
    //   title: "Preparing for TEF Instead?",
    //   description: "Not sure which French exam is right for you? Check out our TEF Canada coaching or compare both exams first.",
    //   buttonText: "Explore TEF Canada Coaching",
    //   link: "/services/tef-canada-coaching",
    // },

    faq: [
      {
        question: "Where can I take TCF Canada coaching in Chandigarh?",
        answer:
          "Inquisitive Mind Academy offers TCF Canada coaching through live online batches for students across Chandigarh, Mohali, Panchkula, and Zirakpur — you can join from home without needing to travel.",
      },
      {
        question: "Is TCF Canada accepted for PR?",
        answer:
          "Yes, TCF Canada is fully recognized by IRCC and can be used to claim French-language CRS points under Express Entry, alongside TEF Canada.",
      },
      {
        question: "What CLB score do I need for Canada PR?",
        answer:
          "It depends on your CRS goals — many candidates target at least CLB 7 for a meaningful points boost, while CLB 9 unlocks higher point brackets. Your trainer will help set a realistic target based on your current level.",
      },
      {
        question: "How long does it take to prepare for TCF Canada?",
        answer:
          "Most students take our 4-month standard track to build proficiency from scratch, though a 2-month crash course is available for candidates who already have a base level of French.",
      },
      {
        question: "Do you offer TCF Canada exam registration guidance?",
        answer:
          "Yes, we guide students through choosing a nearby test center, understanding the registration process, and picking an exam date that aligns with their PR application timeline.",
      },
      {
        question: "Are online TCF Canada classes effective for exam prep?",
        answer:
          "Yes, our live online batches follow the same structured curriculum, mock tests, and one-on-one trainer feedback you'd expect from an in-person class — students across Chandigarh, Mohali, Panchkula, and Zirakpur join these batches from home.",
      },
      {
        question: "Is TCF or TEF better for Canada PR?",
        answer:
          "Both are equally valid and IRCC-recognized. TCF Canada's progressive A1–C2 format tends to suit beginners, while TEF Canada's fixed-difficulty format tends to suit stronger candidates. We can help you decide based on a quick assessment.",
      },
      {
        question: "How much do classes cost?",
        answer:
          "TCF Canada coaching fees depend on the class format and learning mode. Contact us for current fees — every batch starts with a free trial class.",
      },
    ],

    areasWeServe: [
      { city: "Chandigarh", center: "All Sectors & Online", href: "/services/tcf-canada-coaching-chandigarh" },
      { city: "Mohali", center: "Live Online TCF Batches", href: "/locations/french-classes-mohali" },
      { city: "Panchkula", center: "Live Online TCF Batches", href: "/locations/french-classes-panchkula" },
      { city: "Zirakpur", center: "Live Online TCF Batches", href: "/locations/french-classes-zirakpur" },
    ],

    relatedServices: [
      "tef-canada-coaching-chandigarh",
      "french-classes-chandigarh",
      "delf-coaching-chandigarh",
    ],

    relatedBlogs: [
      "tcf-canada-exam-guide-registration-fees-score-chart",
      "what-is-tef-tcf-exam-comparison-scores-fees",
      "french-classes-fees-in-chandigarh-cost-guide",
    ],

    finalCta: {
      title: "Start Your TCF Canada Preparation in Chandigarh Today",
      description:
        "Book a free consultation, get your level assessed, and start preparing for your target CLB score with structured, exam-focused batches.",
      buttonText: "Book Free Consultation",
      whatsappMsg: "Hi Inquisitive Mind Academy! I want to know more about TCF Canada coaching in Chandigarh. Please share batch timings and fees.",
    },

   seo: {
  title: "TCF Canada Coaching in Chandigarh & Online | CLB Prep",
 description:
  "TCF Canada coaching for Chandigarh students via live online batches covering all four modules, mocks & study plans. Book a free consultation today.",
   keywords: [
    "TCF Canada coaching Chandigarh",
    "TCF classes in Chandigarh",
    "TCF Canada institute Chandigarh",
    "best TCF coaching in Chandigarh",
    "TCF coaching center Chandigarh",
    "TCF Canada coaching Punjab",
    "TCF Canada coaching Tricity",
    "TCF Canada coaching near PGGC Chandigarh",
  ],
},
  },
  {
    slug: "tef-canada-coaching-chandigarh",
    category: "student",
    targetAudience: "For Canada PR & Immigration Aspirants in Chandigarh",
    ctaType: "enroll",
    title: "TEF Canada Coaching Chandigarh | Inquisitive Mind Academy",
    subtitle: "Structured TEF Canada Preparation for Express Entry, PR & CRS Points — Live Online Classes for Chandigarh Students",
    description:
      "Join TEF Canada coaching for Chandigarh students with Inquisitive Mind Academy. Expert-led live online batches covering Listening, Speaking, Reading & Writing, mock tests, and a personalized study plan to help you hit your target CLB score for Canada PR.",
    coverImage:
      "/services/tef-canada-coaching-chandigarh/cover.webp",

    trustBadges: [
      "100% Live Online Classes",
      "Mock Tests Included",
      "DELF/DALF-Trained Faculty",
      "Small Batch Sizes (6–10 Students)",
    ],

    briefOverview: {
      summary:
        "Searching for TEF Canada coaching near you in Chandigarh? Inquisitive Mind Academy offers structured, exam-focused TEF Canada preparation through live online batches for students across Chandigarh, Mohali, Panchkula, and Zirakpur — whether you're targeting Express Entry CRS points, a study permit, or Canadian citizenship. Our trainers focus on all four TEF modules with regular mock tests so you walk into the exam center knowing exactly what to expect.",
      highlights: [
        "Dedicated TEF Canada batches — not a generic French class repurposed for exam prep",
        "Live online classes accessible from anywhere in Chandigarh and the wider Tricity area",
        "Regular full-length mock tests with detailed score feedback",
        "Guidance on registration, exam centers, and CLB score targets for your PR goals",
      ],
    },

    quickInfo: {
      duration: "4 Months (Standard Track) / 2 Months (Crash Course)",
      mode: "100% Live Online",
      level: "A1 to C2 — Based on Your Target CLB Score",
      batchSize: "6–10 Students",
      certification: "Live TEF Canada Exam-Format Coaching",
    },

    howItWorks: [
      {
        step: "01",
        title: "Free Level Assessment",
        desc: "Take a quick diagnostic to identify your current French level and the CLB score you're realistically targeting.",
      },
      {
        step: "02",
        title: "Join Your Batch",
        desc: "Get placed in a live online batch matched to your level and preferred timing.",
      },
      {
        step: "03",
        title: "Structured TEF Preparation",
        desc: "Work through Listening, Reading, Speaking, and Writing modules with weekly progress checks and mock tests.",
      },
      {
        step: "04",
        title: "Exam Booking Support",
        desc: "Get guidance on registering at your nearest TEF Canada test center and choosing the right exam date.",
      },
    ],

    whatsCovered: [
      {
        title: "All Four TEF Canada Modules",
        desc: "Focused practice on Listening, Reading, Speaking, and Writing — matched to TEF's fixed-difficulty exam format.",
      },
      {
        title: "Full-Length Mock Tests",
        desc: "Simulated TEF Canada mock tests under timed conditions, with detailed feedback on your CLB-equivalent score.",
      },
      {
        title: "CLB Score Targeting",
        desc: "Preparation mapped directly to your required CLB level — whether that's CLB 7 for a solid CRS boost or CLB 9 for maximum points.",
      },
      {
        title: "Speaking & Writing Feedback",
        desc: "One-on-one correction for the two modules most students struggle to self-assess.",
      },
    ],

    whyChooseUs: [
      {
        title: "Built for Chandigarh Students",
        desc: "Live online batches timed and structured specifically for students across Chandigarh and the Tricity area — no commute needed.",
      },
      {
        title: "Exam-Focused, Not Generic",
        desc: "Our TEF batches are built specifically around the exam's fixed-difficulty format and longer passages, not a general spoken French course.",
      },
      {
        title: "Experienced French Faculty",
        desc: "Learn from DELF/DALF-trained trainers with a decade of teaching experience across adult and exam-prep learners.",
      },
      {
        title: "Flexible Batch Timings",
        desc: "Weekday, weekend, and evening batches available for working professionals and students alike.",
      },
    ],

    pricing: {
      planName: "TEF Canada Coaching Fee",
      fee: "Contact for Current Batch Fees",
      originalFee: "",
      duration: "Per Course (4 Months) or Crash Course (2 Months)",
      includes: [
        "All 4 Module Training (Listening, Reading, Speaking, Writing)",
        "Full-Length Mock Tests",
        "Personalized Study Plan",
        "Exam Registration Guidance",
      ],
      discountNote: "Fees vary by batch type and duration. Message us for current pricing and available slots.",
      pricePageLink: "/services/tef-canada-coaching-chandigarh",
      pricePageTitle: "Contact Us for Current Fees & Batch Availability",
    },

    faq: [
      {
        question: "Where can I take TEF Canada coaching in Chandigarh?",
        answer:
          "Inquisitive Mind Academy offers TEF Canada coaching through live online batches for students across Chandigarh, Mohali, Panchkula, and Zirakpur — you can join from home without needing to travel.",
      },
      {
        question: "Is TEF Canada accepted for PR?",
        answer:
          "Yes, TEF Canada is fully recognized by IRCC and can be used to claim French-language CRS points under Express Entry, alongside TCF Canada.",
      },
      {
        question: "What CLB score do I need for Canada PR?",
        answer:
          "It depends on your CRS goals — many candidates target at least CLB 7 for a meaningful points boost, while CLB 9 unlocks higher point brackets. Your trainer will help set a realistic target based on your current level.",
      },
      {
        question: "How long does it take to prepare for TEF Canada?",
        answer:
          "Most students take our 4-month standard track to build proficiency from scratch, though a 2-month crash course is available for candidates who already have a base level of French.",
      },
      {
        question: "Is TEF or TCF better for Canada PR?",
        answer:
          "Both are equally valid and IRCC-recognized. TEF Canada's fixed-difficulty format tends to suit stronger candidates targeting CLB 7+, while TCF Canada's progressive A1–C2 format tends to suit beginners. We can help you decide based on a quick assessment.",
      },
      {
        question: "Where can I take the TEF exam in Chandigarh?",
        answer:
          "TEF Canada is conducted through Alliance Française Chandigarh and other CCIP-authorized centers in the Tricity region. We guide students through registration and exam-date selection as part of our coaching.",
      },
      {
        question: "How much do classes cost?",
        answer:
          "TEF Canada coaching fees depend on the class format and learning mode. Contact us for current fees — every batch starts with a free trial class.",
      },
    ],

    areasWeServe: [
      { city: "Chandigarh", center: "All Sectors & Online", href: "/services/tef-canada-coaching-chandigarh" },
      { city: "Mohali", center: "Live Online TEF Batches", href: "/locations/french-classes-mohali" },
      { city: "Panchkula", center: "Live Online TEF Batches", href: "/locations/french-classes-panchkula" },
      { city: "Zirakpur", center: "Live Online TEF Batches", href: "/locations/french-classes-zirakpur" },
    ],

    relatedServices: [
      "tcf-canada-coaching-chandigarh",
      "french-classes-chandigarh",
      "delf-coaching-chandigarh",
    ],

    relatedBlogs: [
      "tef-canada-exam-guide-registration-fees-score-chart",
      "what-is-tef-tcf-exam-comparison-scores-fees",
      "french-classes-fees-in-chandigarh-cost-guide",
    ],

    finalCta: {
      title: "Start Your TEF Canada Preparation in Chandigarh Today",
      description:
        "Book a free consultation, get your level assessed, and start preparing for your target CLB score with structured, exam-focused batches.",
      buttonText: "Book Free Consultation",
      whatsappMsg: "Hi Inquisitive Mind Academy! I want to know more about TEF Canada coaching in Chandigarh. Please share batch timings and fees.",
    },

  seo: {
  title: "TEF Canada Coaching in Chandigarh & Online | CLB Prep",
  description:
    "TEF Canada coaching for Chandigarh students via live online batches covering all four modules, mocks & study plans. Book a free consultation today.",
  keywords: [
    "TEF Canada coaching Chandigarh",
    "TEF classes in Chandigarh",
    "TEF Canada institute Chandigarh",
    "best TEF coaching in Chandigarh",
    "TEF coaching center Chandigarh",
    "TEF Canada coaching Punjab",
    "TEF Canada coaching Tricity",
    "TEF Canada trainer near me",
  ],
},
  },
    {
    slug: "delf-coaching-chandigarh",
    category: "student",
    targetAudience: "For Study-Abroad Aspirants, Students & Working Professionals",
    ctaType: "enroll",
    title: "DELF Coaching in Chandigarh: A1, A2, B1 & B2 Exam Preparation",
    subtitle: "Level-Wise DELF Preparation with Live Online Classes, Mock Papers and Speaking Practice",
    description:
      "Prepare for the DELF exam with level-wise coaching from Inquisitive Mind Academy. Live online batches cover listening, reading, writing and speaking, with timed mock papers, tutor feedback and guidance on exam registration.",
    coverImage: "/services/delf-coaching-chandigarh/cover.webp",

    trustBadges: [
      "Live Online Batches",
      "DELF/DALF-Trained Faculty",
      "Timed Mock Papers",
      "Free Level Check & Trial Class",
    ],

    briefOverview: {
      summary:
        "The DELF exam rewards preparation that matches its format, not just general French. Our DELF coaching in Chandigarh follows the exam paper by paper: you practise each of the four skills at your level, sit timed mock papers and get written and spoken feedback before exam day. Batches run live online for learners across Chandigarh, Mohali, Panchkula and Zirakpur, taught by DELF/DALF-trained faculty.",
      highlights: [
        "Separate batches for DELF A1, A2, B1 and B2, so you study at the level you will sit",
        "Practice built around the four papers: listening, reading, writing and speaking",
        "Timed mock papers scored out of 25 per skill, so you can see where marks are lost",
        "Guidance on reading the exam calendar and registering within the window",
      ],
    },

    quickInfo: {
      duration: "8–10 Weeks per Level",
      mode: "Live Online Batches & 1-on-1 Sessions",
      level: "DELF A1 to B2 (DALF C1–C2 on request)",
      batchSize: "6–10 Students (or 1-on-1)",
      certification: "Official DELF diploma from the exam centre (exam fee paid separately)",
    },

    howItWorks: [
      {
        step: "01",
        title: "Free Level Check",
        desc: "A short assessment shows which DELF level you should sit now and which one to plan next.",
      },
      {
        step: "02",
        title: "Join a Level-Wise Batch",
        desc: "Get placed in a live online batch for your level, or choose 1-on-1 sessions if you need a faster or more flexible schedule.",
      },
      {
        step: "03",
        title: "Practise Paper by Paper",
        desc: "Work through listening, reading, writing and speaking with weekly tasks, corrections and timed mock papers.",
      },
      {
        step: "04",
        title: "Register and Sit the Exam",
        desc: "We help you read your centre's calendar, register within the window and prepare for exam day.",
      },
    ],

    whatsCovered: [
      {
        title: "Listening & Reading Papers",
        desc: "Timed practice with level-appropriate audio and texts, plus strategies for each question type.",
      },
      {
        title: "Writing Tasks by Level",
        desc: "Messages, letters, opinion pieces and argued essays, with line-by-line correction from your tutor.",
      },
      {
        title: "Speaking Test Practice",
        desc: "Guided interviews, presentations and examiner-style questions, with feedback on fluency and pronunciation.",
      },
      {
        title: "Mock Papers & Score Review",
        desc: "Full timed mocks scored against the pass mark of 50 out of 100 and the 5 out of 25 minimum per paper.",
      },
      {
        title: "Registration & Exam-Day Guidance",
        desc: "How to find exam dates, register on time, and what to carry on the day.",
      },
    ],

    whyChooseUs: [
      {
        title: "Prepared Paper by Paper",
        desc: "Every class ties back to one of the four exam papers, so your study time goes where the marks are.",
      },
      {
        title: "Honest Advice on the Right Exam",
        desc: "DELF is not accepted for Canada Express Entry. If PR is your goal, we will point you to TEF or TCF instead of selling you the wrong course.",
      },
      {
        title: "Small Batches, Real Feedback",
        desc: "Batches are capped small so every learner gets corrected writing and speaking practice, not only listening drills.",
      },
      {
        title: "DELF/DALF-Trained Faculty",
        desc: "Learn from faculty with 10+ years of teaching experience across adult and exam-preparation learners.",
      },
    ],

    pricing: {
      planName: "DELF Coaching — Level-Wise Batches",
      fee: "Contact for Current Batch Fees",
      originalFee: "",
      duration: "Per Level (8–10 Weeks)",
      includes: [
        "Level-wise live batch (A1 to B2)",
        "Timed mock papers with score review",
        "Writing correction and speaking feedback",
        "Exam registration guidance",
        "Free level check and trial class",
      ],
      discountNote:
        "Coaching fees are separate from the official DELF exam fee, which is paid to the exam centre. See our DELF exam guide for 2026 exam fees.",
      pricePageLink: "/blogs/delf-exam-guide-levels-fees-pattern-results",
      pricePageTitle: "Read the DELF Exam Guide & 2026 Fees",
    },

    faq: [
      {
        question: "How can I prepare for the DELF exam?",
        answer:
          "Start with a level check, read the official exam guide for your level, then practise all four skills every week: daily listening, a corrected writing task, spoken practice with feedback and timed mock papers before the exam. A structured batch keeps all four on schedule.",
      },
      {
        question: "Which DELF level should I start with?",
        answer:
          "It depends on how much French you can already use. Complete beginners start with A1, and learners who can handle basic conversation usually start with A2 or B1. Our free level check gives you a clear answer before you pay anything.",
      },
      {
        question: "Can I give DELF A2 without A1, or go straight to B2?",
        answer:
          "Yes, there is no prerequisite diploma, and you can register for any level directly. The real question is whether your French is ready for that level, and a level check answers that. Joining B2 without a solid B1 base usually means struggling with the writing and speaking papers.",
      },
      {
        question: "How long does DELF preparation take?",
        answer:
          "Our A1 course runs 8 weeks (60 hours), and the A2, B1 and B2 courses run 10 weeks (75 hours) each. Your own timeline depends on your starting level and how often you practise between classes.",
      },
      {
        question: "How do I prepare for the DELF A1 exam?",
        answer:
          "Focus on pronunciation, greetings, numbers, the verbs être and avoir, and short spoken answers about yourself. Then practise the four papers in the A1 format, including a short writing task and a brief speaking interview.",
      },
      {
        question: "Is DELF B2 hard to pass?",
        answer:
          "B2 is demanding because it asks you to argue a point of view in writing and in speech. It is very passable with steady preparation, particularly if you practise the argued essay and the spoken presentation with feedback rather than on your own.",
      },
      {
        question: "Are there free DELF courses online?",
        answer:
          "Free material exists, including official sample papers and listening recordings, and it is useful for practice. What free material rarely gives you is a tutor who corrects your writing and speaking. We offer a free level check and trial class so you can see the difference before you commit.",
      },
      {
        question: "Does Inquisitive Mind Academy conduct the DELF exam?",
        answer:
          "No. The DELF exam is held at authorised centres such as Alliance Française. We prepare you for it and guide your registration, and you pay the exam fee to the centre, separately from coaching fees.",
      },
      {
        question: "Is DELF accepted for Canada PR?",
        answer:
          "No. IRCC accepts TEF Canada and TCF Canada for Express Entry. If you are preparing for Canadian immigration, see our TEF and TCF coaching. If your goal is study in France or a lifetime French certificate, DELF is the right exam.",
      },
      {
        question: "Where is Inquisitive Mind Academy located?",
        answer:
          `Inquisitive Mind Academy is an online academy offering 100% live interactive classes across India and worldwide, plus 1-on-1 home tutoring across the Tricity region (Chandigarh, Mohali, Panchkula, and Zirakpur). We do not operate a walk-in office or physical center. Call or WhatsApp ${SITE_CONFIG.phone} for batch timings and home tutoring consultations.`,
      },
      {
        question: "How much do classes cost?",
        answer:
          "DELF coaching fees depend on your target level (A1–B2), class format, and learning mode. Contact us for current fees — every batch starts with a free trial class.",
      },
    ],

    areasWeServe: [
      { city: "Chandigarh", center: "Live Online & Home Tutoring", href: "/services/delf-coaching-chandigarh" },
      { city: "Mohali", center: "Live Online DELF Batches", href: "/locations/delf-classes-mohali" },
      { city: "Panchkula", center: "Live Online French Batches", href: "/locations/french-classes-panchkula" },
      { city: "Zirakpur", center: "Live Online French Batches", href: "/locations/french-classes-zirakpur" },
    ],

    relatedServices: [
      "french-classes-chandigarh",
      "tef-canada-coaching-chandigarh",
      "tcf-canada-coaching-chandigarh",
    ],

    relatedBlogs: [
      "delf-exam-guide-levels-fees-pattern-results",
      "french-classes-fees-in-chandigarh-cost-guide",
      "what-is-tef-tcf-exam-comparison-scores-fees",
    ],

    finalCta: {
      title: "Start Your DELF Preparation in Chandigarh Today",
      description:
        "Book a free level check and trial class, then join a live online batch built around the DELF exam paper by paper.",
      buttonText: "Book Free Trial Class",
      whatsappMsg:
        "Hi Inquisitive Mind Academy! I want to know more about DELF coaching in Chandigarh. Please share batch timings and fees.",
    },

    seo: {
      title: "DELF Coaching Chandigarh & Online (A1–B2) | Free Trial",
      // 54 characters
      description:
        "Join DELF A1, A2, B1 and B2 coaching in Chandigarh and live online with mock tests, speaking practice, and a free level check before you enrol.",
      // 144 characters
      keywords: [
        "DELF coaching in Chandigarh",
        "DELF classes in Chandigarh",
        "DELF preparation classes online",
        "DELF exam preparation course",
        "DELF A1 coaching",
        "DELF B2 coaching",
        "French classes for DELF",
      ],
    },
  },
{
  slug: "home-tutor-chandigarh",
  category: "student",
  targetAudience: "For Parents & Students in Chandigarh, Mohali & Panchkula",
  ctaType: "enroll",
  title: "Home Tutor in Chandigarh for Class 1–12, English & French",
  subtitle:
    "Tell Us What Your Child Needs. We Match a Tutor for Your Sector, Subject and Timing.",
  description:
    "Looking for a home tutor in Chandigarh? Share your child's class, subject and area, and Inquisitive Mind Academy matches a tutor for home or live online tuition across Chandigarh, Mohali and Panchkula. Start with a trial class before you commit.",
  coverImage: "/services/home-tutor-chandigarh/cover.webp",

  trustBadges: [
    "Home & Live Online Tuition",
    "Class 1–12, Spoken English & French",
    "Tutor Profile Check & Demo",
    "Trial Class Before You Commit",
  ],

  briefOverview: {
    summary:
      "Searching 'home tutor near me' usually means scrolling through listings you cannot compare. Here you share your child's class, subject, school board, area and preferred timings once, and we match a tutor whose profile fits. Every tutor goes through a profile check and short demo before being matched. You can choose a tutor who visits your home, or live online tuition if that suits your schedule better. Sessions are 1-on-1, so the tutor can work at your child's pace rather than the class average.",
    highlights: [
      "One request, one matched tutor, instead of calling several tuition bureaus",
      "Home tuition in Chandigarh, Mohali and Panchkula, or live online from anywhere",
      "One subject or several: school subjects, spoken English or French",
      "Trial class first, so you decide only after seeing the tutor teach",
    ],
  },

  quickInfo: {
    duration: "Ongoing — You Set the Sessions per Week",
    mode: "Home Tuition & Live Online",
    level: "Class 1–12, Spoken English, French",
    batchSize: "1-on-1 (Small Group on Request)",
    certification: "Board-Aligned Support (CBSE / ICSE / State Boards)",
  },

  howItWorks: [
    {
      step: "01",
      title: "Share Your Requirement",
      desc: "Tell us the class, subject, school board, your area or sector, and the days and timings that work. Mention any preference, such as a female tutor, and we will try to honour it.",
    },
    {
      step: "02",
      title: "Get Matched With a Tutor",
      desc: "We shortlist a tutor whose subject, class level, area and availability fit your request, based on a profile check and short demo.",
    },
    {
      step: "03",
      title: "Attend a Trial Class",
      desc: "Your child sits a trial class at home or online. If the teaching style does not suit, tell us and we will look for a better match.",
    },
    {
      step: "04",
      title: "Start Regular Sessions",
      desc: "Confirm the schedule and fee plan with your tutor and begin weekly sessions. You can add a second subject or switch between home and online later.",
    },
  ],

  whatsCovered: [
    {
      title: "School Subjects, Class 1 to 12",
      desc: "Maths, Science (Physics, Chemistry, Biology), English, Hindi, Punjabi and Computer, subject to tutor availability in your area.",
    },
    {
      title: "Board Exam & Class Test Support",
      desc: "Chapter-wise revision, doubt solving and practice papers for Class 10 and Class 12 boards and regular school tests.",
    },
    {
      title: "Spoken English",
      desc: "Confidence-building conversation practice for school students and working adults.",
    },
    {
      title: "French Tuition",
      desc: "School-level French and DELF/TEF/TCF preparation, linked to our dedicated French programmes.",
    },
    {
      title: "Homework Help & Concept Rebuilding",
      desc: "Support for students who are falling behind and need basics rebuilt before they can catch up with the class.",
    },
  ],

  whyChooseUs: [
    {
      title: "Matched, Not Browsed",
      desc: "You do not have to compare dozens of unverified profiles. We narrow it to a tutor who fits your child's class, subject, sector and timings.",
    },
    {
      title: "Home or Online, Your Call",
      desc: "Choose a tutor who visits your home, or switch to live online sessions during exams, travel or bad weather without changing tutor.",
    },
    {
      title: "Tutors Checked Before They Reach You",
      desc: "Every tutor in our network passes a profile review and a short demo, so the first class you attend is not their first class with us.",
    },
    {
      title: "Try Before You Commit",
      desc: "A trial class lets your child and you judge the teaching style before agreeing to a schedule.",
    },
  ],

  pricing: {
    planName: "Home Tuition — Fee Plan",
    fee: "Contact for Fee Plan",
    originalFee: "",
    duration: "Monthly, Based on Sessions per Week",
    includes: [
      "Home or live online sessions",
      "Tutor matched to class, subject and area",
      "Trial class before you commit",
      "Evening and weekend timings",
    ],
    discountNote:
      "Fees depend on class, subject, mode and sessions per week. Read our home tuition fees guide to estimate your monthly cost before you enquire.",
    pricePageLink: "/blogs/home-tuition-fees-in-chandigarh-cost-guide",
    pricePageTitle: "Read the Home Tuition Fees Guide",
  },

  tutorCallout: {
    title: "Are You a Tutor Looking for Students?",
    description:
      "Join our tutor network and get matched with parents in Chandigarh, Mohali and Panchkula.",
    buttonText: "Apply as a Home Tutor",
    link: "/services/home-tutor-jobs-chandigarh",
  },

  faq: [
    {
      question: "How do I find a good home tutor in Chandigarh?",
      answer:
        "Start with your child's class, subject and the specific problem, such as weak basics or board exam revision. Then ask for a tutor who teaches that class, attend a trial class, and judge by how clearly the tutor explains and how your child responds. We handle the matching and the profile check, so you only evaluate one or two good fits.",
    },
    {
      question: "How much do classes cost?",
      answer:
        "Home tuition fees depend on the class, subject, and learning mode (home tuition in the Tricity or live online classes). Contact us for current fees — every batch starts with a free trial class.",
    },
    {
      question: "Is home tuition better than coaching classes?",
      answer:
        "It depends on the child. Home tuition suits students who need individual attention, a flexible pace or confidence building, while coaching classes suit self-motivated students who do well in a group and a fixed schedule. Many parents use a tutor to fill the gaps left by school or coaching.",
    },
    {
      question: "Can I hire a home tutor for just one subject?",
      answer:
        "Yes. You can book a tutor for a single subject such as Maths or English, and add a second subject later if you need it.",
    },
    {
      question: "Can I request a female home tutor?",
      answer:
        "Yes, mention it in your request and we will try to match a female tutor. Availability depends on your subject, class level and area.",
    },
    {
      question: "Do you have home tutors near me in Mohali and Panchkula?",
      answer:
        "Yes. We match home tutors across Chandigarh, Mohali and Panchkula. Tell us your sector or phase and we look for a tutor close to you so travel time does not become a problem.",
    },
    {
      question: "What if there is no tutor available in my sector?",
      answer:
        "We offer live online tuition with the same matching process, so your child does not have to wait for a nearby home tutor.",
    },
    {
      question: "Can my child try a class before we commit?",
      answer:
        "Yes. Every match starts with a trial class so you can judge the teaching before agreeing to a schedule and fee plan.",
    },
    {
      question: "Is online tuition as effective as home tuition?",
      answer:
        "For most subjects, yes, if the tutor is engaged and your child has a quiet space and a stable connection. Younger children often do better with a tutor at home, while older students usually adapt to online sessions easily.",
    },
    {
      question: "How is this different from a tuition bureau or agency?",
      answer:
        "Instead of handing you a phone number, we match a tutor against your class, subject, area and timings after a profile check and demo. You also get a trial class, so you decide after seeing the tutor teach.",
    },
  ],

  areasWeServe: [
    { city: "Chandigarh", center: "All Sectors (Home & Online)", href: "/services/home-tutor-chandigarh" },
    { city: "Mohali", center: "All Phases & Sectors", href: "/locations/home-tuition-mohali" },
    { city: "Panchkula", center: "All Sectors", href: "/locations/home-tuition-panchkula" },
    { city: "Online", center: "Live Online From Anywhere", href: "/services/home-tutor-chandigarh" },
  ],

  relatedServices: [
    "french-classes-chandigarh",
    "home-tutor-jobs-chandigarh",
  ],

  relatedBlogs: [
    "home-tuition-fees-in-chandigarh-cost-guide",
    "french-classes-fees-in-chandigarh-cost-guide",
  ],

  finalCta: {
    title: "Request a Home Tutor Today",
    description:
      "Share your child's class, subject and area, and we will match a tutor and set up a trial class.",
    buttonText: "Request a Tutor",
    whatsappMsg:
      "Hi Inquisitive Mind Academy! I want to request a home tutor. Class: __, Subject: __, Area: __.",
  },

  seo: {
    title: "Home Tutor in Chandigarh | Inquisitive Mind Academy",
    // 51 characters
    description:
      "Find a home tutor in Chandigarh for Class 1–12, spoken English and French. Share your needs, get matched, and start with a free trial class.",
    // 140 characters
    keywords: [
      "home tutor in Chandigarh",
      "home tuition in Chandigarh",
      "home tutor near me",
      "home tuition near me",
      "tuition teacher in Chandigarh",
      "female home tutor in Chandigarh",
      "personal tutor near me",
      "one on one tuition",
      "find a tutor near me",
      "online home tutor",
    ],
  },
},
{
  slug: "spoken-english-classes-chandigarh",
  category: "student",
  targetAudience: "For Adults, Students & Working Professionals",
  ctaType: "enroll",
  title: "Spoken English Classes in Chandigarh — Online & At Home",
  subtitle:
    "Speak With Confidence at Work, in Interviews and in Daily Life. Beginner to Advanced Tracks.",
  description:
    "Join spoken English classes in Chandigarh, live online or at home. Practise real conversations with a tutor matched to your level, whether you are a student, a job seeker or a working professional.",
  coverImage: "/services/spoken-english-classes-chandigarh/cover.webp",

  trustBadges: [
    "Live Online & Home Sessions",
    "Beginner to Advanced Tracks",
    "Evening & Weekend Timings",
    "Demo Class Before You Join",
  ],

  briefOverview: {
    summary:
      "Most people who search for an English speaking course already know grammar rules. What holds them back is speaking: hesitating before sentences, translating from Hindi or Punjabi in their head, and freezing in meetings or interviews. Our spoken English classes are built around speaking time. In every session you talk, get corrected on the spot, and repeat until the sentence comes out naturally. We match you with a tutor for your level and goal, and you can learn live online from anywhere or with a tutor at home in Chandigarh, Mohali or Panchkula.",
    highlights: [
      "Speaking-first sessions: most of the class is you talking, not listening",
      "Tracks for adults, college students, job seekers and school students",
      "Live online across India, or home sessions in the Tricity",
      "Demo class first, so you can judge the tutor before you commit",
    ],
  },

  quickInfo: {
    duration: "Flexible — Beginner, Intermediate & Advanced Tracks",
    mode: "Live Online & Home Tutoring",
    level: "Beginner to Advanced",
    batchSize: "1-on-1 & Small Groups",
    certification: "Progress Reviews With Your Tutor",
  },

  howItWorks: [
    {
      step: "01",
      title: "Tell Us Your Goal",
      desc: "Share why you want to improve: interviews, a new job, college, travel or everyday confidence, plus your timings and whether you prefer online or home sessions.",
    },
    {
      step: "02",
      title: "Quick Level Check",
      desc: "A short conversation shows where you are today: how fluent you are, where you hesitate, and which grammar and vocabulary gaps matter most.",
    },
    {
      step: "03",
      title: "Attend a Demo Class",
      desc: "Meet your matched tutor in a demo session and see how the class works before agreeing to a schedule.",
    },
    {
      step: "04",
      title: "Practise Weekly, Track Progress",
      desc: "Join regular sessions with speaking drills, feedback and homework, and review your progress with your tutor as you move up levels.",
    },
  ],

  whatsCovered: [
    {
      title: "Fluency & Daily Conversation",
      desc: "Everyday speaking practice so you can answer without translating in your head: introductions, phone calls, shopping, travel and small talk.",
    },
    {
      title: "Pronunciation & Accent Clarity",
      desc: "Correcting commonly mispronounced sounds and word stress so people understand you the first time.",
    },
    {
      title: "Vocabulary & Grammar for Speaking",
      desc: "The grammar you actually use while talking, such as tenses, questions and sentence building, taught through conversation instead of worksheets.",
    },
    {
      title: "Interview & Workplace English",
      desc: "Mock interviews, self-introduction, meetings, presentations and email-style phrasing for job seekers and working professionals.",
    },
    {
      title: "Confidence & Public Speaking",
      desc: "Gradual practice in speaking up, from one-to-one to short presentations, to remove hesitation and fear of making mistakes.",
    },
    {
      title: "English for Kids & School Students",
      desc: "Age-appropriate sessions for school students building spoken confidence alongside their school English.",
    },
  ],

  whyChooseUs: [
    {
      title: "You Talk for Most of the Class",
      desc: "Passive lectures do not make you fluent. Our sessions are structured so you speak, get corrected and repeat, which is what builds fluency.",
    },
    {
      title: "Matched to Your Level and Goal",
      desc: "A beginner needs different practice from a manager preparing for presentations. We match a tutor to your level and reason for learning.",
    },
    {
      title: "Online or At Home",
      desc: "Learn live online from anywhere in India, or choose home sessions in Chandigarh, Mohali and Panchkula when a tutor is available near you.",
    },
    {
      title: "Timings for Working People",
      desc: "Evening and weekend slots for professionals, and after-school slots for students.",
    },
  ],

  pricing: {
    planName: "Spoken English — Fee Plan",
    fee: "Contact for Fee Plan",
    originalFee: "",
    duration: "Monthly, Based on Sessions per Week",
    includes: [
      "Live online or home sessions",
      "Level check and demo class",
      "Speaking drills and feedback",
      "Progress review with your tutor",
    ],
    discountNote:
      "Fees depend on your level, mode (online or home), and whether you choose 1-on-1 or a small group. Read our home tuition fees guide to see how tuition costs are worked out.",
    pricePageLink: "/blogs/home-tuition-fees-in-chandigarh-cost-guide",
    pricePageTitle: "Read the Tuition Fees Guide",
  },

  tutorCallout: {
    title: "Are You an English Tutor?",
    description:
      "Teach spoken English online or at home and get matched with learners in Chandigarh and across India.",
    buttonText: "Apply as an Online Tutor",
    link: "/services/online-tutor-jobs",
  },

  faq: [
    {
      question: "How long does it take to learn spoken English?",
      answer:
        "It depends on your starting level and how often you practise. Many learners notice clear improvement in confidence within a few months of regular, speaking-focused sessions, while reaching advanced fluency takes longer. Frequent practice matters more than long classes once a week.",
    },
    {
      question: "Can I learn spoken English online?",
      answer:
        "Yes. Live online classes work well for spoken English because the practice is conversational. All you need is a quiet space, a stable internet connection and a tutor who corrects you in real time.",
    },
    {
      question: "Which is the best spoken English class near me?",
      answer:
        "Look for a class where you speak for most of the session, get corrected immediately, and are taught at your own level. Attend a demo class before committing, and judge by how much you spoke, not by how much you listened.",
    },
    {
      question: "How much do classes cost?",
      answer:
        "Spoken English fees depend on your level, format (1-on-1 or small group), and mode (live online or Tricity home sessions). Contact us for current fees — every batch starts with a free trial class.",
    },
    {
      question: "Can adults learn spoken English from scratch?",
      answer:
        "Yes. Many adults start from basic sentences and build up. Beginner tracks focus on everyday vocabulary and short, simple conversations so you can start speaking from the first class.",
    },
    {
      question: "Is a spoken English course worth it?",
      answer:
        "It is worth it if your main problem is speaking confidently, such as in interviews, meetings or daily conversation. If you already speak fluently and only need written English, a writing course may suit you better.",
    },
    {
      question: "How can I improve my English speaking fast?",
      answer:
        "Speak every day, even if you make mistakes, record yourself and listen back, learn full phrases instead of single words, and practise with a tutor who corrects you. Consistency beats cramming.",
    },
    {
      question: "Do you offer spoken English classes for kids?",
      answer:
        "Yes, we match tutors for school students. Tell us your child's class and age so we find a tutor who teaches at the right level.",
    },
    {
      question: "Are there evening or weekend spoken English classes for working professionals?",
      answer:
        "Yes. We offer evening and weekend slots so you can learn around your office hours.",
    },
    {
      question: "Are online or offline spoken English classes better?",
      answer:
        "Both can work. Online classes save travel time and give you more tutor choice, while home sessions suit younger learners and people who prefer face-to-face practice. We offer both.",
    },
  ],

  areasWeServe: [
    { city: "Chandigarh", center: "Home & Online Sessions", href: "/services/spoken-english-classes-chandigarh" },
    { city: "Mohali", center: "Home & Online Sessions", href: "/locations/home-tuition-mohali" },
    { city: "Panchkula", center: "Home & Online Sessions", href: "/locations/home-tuition-panchkula" },
    { city: "Online (India)", center: "Live Online From Anywhere", href: "/services/spoken-english-classes-chandigarh" },
  ],

  relatedServices: [
    "home-tutor-chandigarh",
    "online-tutor-jobs",
    "french-classes-chandigarh",
  ],

  relatedBlogs: [
    "home-tuition-fees-in-chandigarh-cost-guide",
  ],

  finalCta: {
    title: "Book Your Spoken English Demo Class",
    description:
      "Tell us your level and goal, and we will match a tutor and set up a demo class.",
    buttonText: "Book a Demo Class",
    whatsappMsg:
      "Hi Inquisitive Mind Academy! I want to join spoken English classes. Level: __, Goal: __, Preferred mode (online/home): __.",
  },

  seo: {
    title: "Spoken English Classes in Chandigarh — Online & Home",
    // 52 characters
    description:
      "Build daily fluency with Spoken English classes in Chandigarh, live online or at home for students and professionals. Book a free trial class.",
    // 143 characters
    keywords: [
      "spoken English classes in Chandigarh",
      "spoken English classes near me",
      "English speaking course",
      "English speaking classes",
      "online spoken English classes",
      "English speaking course for adults",
      "English tutor in Chandigarh",
      "English speaking classes for kids",
    ],
  },
},
{
  slug: "maths-science-tutor-chandigarh",
  category: "student",
  targetAudience: "For Class 6–12 Students & Parents",
  ctaType: "enroll",
  title: "Maths & Science Tutor in Chandigarh — Class 6 to 12",
  subtitle:
    "Maths, Physics, Chemistry and Biology Tutors, at Home or Live Online, Matched to Your Board.",
  description:
    "Find a maths or science tutor in Chandigarh for Class 6 to 12. Get matched with a Maths, Physics, Chemistry or Biology tutor for 1-on-1 home or live online tuition, aligned to your school board, with a trial class first.",
  coverImage: "/services/maths-science-tutor-chandigarh/cover.webp",

  trustBadges: [
    "Maths, Physics, Chemistry & Biology",
    "Class 6–12, All Boards",
    "Home & Live Online 1-on-1",
    "Trial Class First",
  ],

  briefOverview: {
    summary:
      "Maths and science are the subjects where one missed concept quietly breaks the next five chapters. A student who never understood fractions struggles with algebra, and one who skipped force and motion struggles with every physics chapter after it. A good tutor finds the actual gap and rebuilds from there, instead of repeating what the class already covered. Tell us the class, board and the chapters that cause trouble, and we match a maths or science tutor who teaches that syllabus, at home in the Tricity or live online.",
    highlights: [
      "Subject-specific tutors for Maths, Physics, Chemistry and Biology",
      "Class 6 to 12 for CBSE, ICSE and state boards, including board-exam revision",
      "1-on-1 sessions that start from the concept your child is missing",
      "Home visits across Chandigarh, Mohali and Panchkula, or live online",
    ],
  },

  quickInfo: {
    duration: "Ongoing — Sessions Set by You",
    mode: "Home Tuition & Live Online",
    level: "Class 6–12 Maths, Physics, Chemistry, Biology",
    batchSize: "1-on-1 (Small Group on Request)",
    certification: "Board-Aligned Support (CBSE / ICSE / State Boards)",
  },

  howItWorks: [
    {
      step: "01",
      title: "Share Class, Board & Problem Chapters",
      desc: "Tell us the class, board, subject and the chapters or topics that cause trouble, plus your sector and timings.",
    },
    {
      step: "02",
      title: "Get Matched With a Subject Tutor",
      desc: "We match a tutor who teaches that subject and class, based on a profile check and short demo.",
    },
    {
      step: "03",
      title: "Trial Class on a Real Topic",
      desc: "The trial class uses a chapter your child finds difficult, so you can see how the tutor explains it.",
    },
    {
      step: "04",
      title: "Regular Sessions With Practice",
      desc: "Begin weekly sessions with concept teaching, practice questions and test preparation, and add another subject whenever you need.",
    },
  ],

  whatsCovered: [
    {
      title: "Maths, Class 6 to 12",
      desc: "Arithmetic and algebra foundations, geometry, trigonometry, and Class 10 and 12 board-level problem solving.",
    },
    {
      title: "Physics",
      desc: "Concept-first teaching of mechanics, electricity, optics and modern physics, with numericals practised step by step.",
    },
    {
      title: "Chemistry",
      desc: "Physical, organic and inorganic chemistry, including equations, reactions and numericals, taught for understanding rather than memorising.",
    },
    {
      title: "Biology",
      desc: "Diagrams, processes and terminology for Class 9 to 12, with revision methods that help the content stick.",
    },
    {
      title: "Board Exam & Test Preparation",
      desc: "Chapter-wise revision, previous-year-style questions and timed practice before school tests and board exams.",
    },
  ],

  whyChooseUs: [
    {
      title: "A Tutor for the Subject, Not Just 'Any Tutor'",
      desc: "A good maths teacher is not automatically a good physics teacher. We match you to a tutor who teaches your specific subject and class.",
    },
    {
      title: "Gaps Found and Fixed First",
      desc: "The trial class is based on a topic your child struggles with, so we can see quickly whether the tutor can fix the gap rather than repeat the textbook.",
    },
    {
      title: "Board-Aligned Teaching",
      desc: "Share the board and class, and we match a tutor who teaches that syllabus and exam pattern.",
    },
    {
      title: "Home Visits or Live Online",
      desc: "Choose a tutor nearby for home sessions, or switch to live online during exams or when no tutor is free in your sector.",
    },
  ],

  pricing: {
    planName: "Maths & Science Tuition — Fee Plan",
    fee: "Contact for Fee Plan",
    originalFee: "",
    duration: "Monthly, Based on Sessions per Week",
    includes: [
      "1-on-1 home or live online sessions",
      "Tutor matched to subject, class and board",
      "Trial class on a real topic",
      "Flexible evening and weekend timings",
    ],
    discountNote:
      "Fees depend on the class, subject, mode and sessions per week, and senior classes usually cost more than middle school. Our home tuition fees guide explains how to estimate your monthly cost.",
    pricePageLink: "/blogs/home-tuition-fees-in-chandigarh-cost-guide",
    pricePageTitle: "Read the Home Tuition Fees Guide",
  },

  tutorCallout: {
    title: "Are You a Maths or Science Tutor?",
    description:
      "Join our tutor network and get matched with Class 6–12 students across the Tricity.",
    buttonText: "Apply as a Home Tutor",
    link: "/services/home-tutor-jobs-chandigarh",
  },

  faq: [
    {
      question: "How do I find a good maths tutor in Chandigarh?",
      answer:
        "Start with the class, the board and the specific chapters your child finds hard. Then attend a trial class on one of those chapters and judge whether the tutor explains the concept clearly and checks understanding with questions. We match you to a tutor for your subject and class so you only compare one or two good fits.",
    },
    {
      question: "Is a maths tutor worth it for Class 10?",
      answer:
        "Usually yes if your child has gaps in basics, struggles with problem solving, or needs board exam practice. A 1-on-1 tutor can find and fix the exact gap faster than a large class can.",
    },
    {
      question: "Can I get a separate tutor for physics or chemistry?",
      answer:
        "Yes. You can book a tutor for a single subject such as Class 12 Physics or Class 11 Chemistry, and add other subjects later. Availability depends on the subject, class and your area.",
    },
    {
      question: "Do you have a biology tutor in Chandigarh?",
      answer:
        "We match biology tutors for Class 9 to 12 depending on availability in your area. Send us your class, board and timings and we will confirm what we can offer.",
    },
    {
      question: "Which classes and boards do you cover?",
      answer:
        "We cover Class 6 to 12 for CBSE, ICSE and state boards. Mention your board and class when you request a tutor so we match the right syllabus.",
    },
    {
      question: "Is 1-on-1 maths tuition better than a coaching class?",
      answer:
        "For students with weak basics or who need individual pace, 1-on-1 tuition usually works better. For students who understand lessons and need group practice, a coaching class may be enough. Many parents use a tutor to fix specific gaps alongside school.",
    },
    {
      question: "Can my child get a tutor for just one chapter or one exam?",
      answer:
        "Yes. You can book a short set of sessions focused on specific chapters or an upcoming test or board exam.",
    },
    {
      question: "Are online maths and science classes as effective as home tuition?",
      answer:
        "Yes for most students, if the tutor uses a digital whiteboard or paper on camera to work through problems and the student has a stable connection. Younger students may prefer a tutor at home.",
    },
    {
      question: "Do you offer maths and science tuition in Mohali and Panchkula?",
      answer:
        "Yes. We match tutors across Chandigarh, Mohali and Panchkula, and offer live online tuition where no nearby tutor is available.",
    },
    {
      question: "How much do classes cost?",
      answer:
        "Maths and Science tuition fees depend on the class, subject, and learning mode (home tuition or live online). Contact us for current fees — every batch starts with a free trial class.",
    },
  ],

  areasWeServe: [
    { city: "Chandigarh", center: "All Sectors (Home & Online)", href: "/services/maths-science-tutor-chandigarh" },
    { city: "Mohali", center: "All Phases & Sectors", href: "/locations/home-tuition-mohali" },
    { city: "Panchkula", center: "All Sectors", href: "/locations/home-tuition-panchkula" },
    { city: "Online", center: "Live Online From Anywhere", href: "/services/online-maths-tutor" },
  ],

  relatedServices: [
    "online-maths-tutor",
    "home-tutor-chandigarh",
    "spoken-english-classes-chandigarh",
    "home-tutor-jobs-chandigarh",
  ],

  relatedBlogs: [
    "home-tuition-fees-in-chandigarh-cost-guide",
  ],

  finalCta: {
    title: "Request a Maths or Science Tutor Today",
    description:
      "Share the class, board, subject and problem chapters, and we will match a tutor and set up a trial class.",
    buttonText: "Request a Tutor",
    whatsappMsg:
      "Hi Inquisitive Mind Academy! I want a maths/science tutor. Class: __, Board: __, Subject: __, Area: __.",
  },

    seo: {
      title: "Maths & Science Tutor Chandigarh | Inquisitive Mind Academy",
      // 59 characters
      description:
        "Maths, Physics, Chemistry and Biology tutors in Chandigarh for Class 6–12. Home or online 1-on-1 tuition matched to your board, with a free trial class.",
      // 151 characters
      keywords: [
        "maths tuition in Chandigarh",
        "maths tutor in Chandigarh",
        "physics tutor in Chandigarh",
        "chemistry tutor in Chandigarh",
        "biology tutor in Chandigarh",
        "science tuition in Chandigarh",
        "class 10 maths tuition",
        "class 12 physics tutor",
        "maths tutor in Mohali",
      ],
    },
  },

  {
    slug: "online-maths-tutor",
    category: "student",
    targetAudience: "For Class 6–12 Students & Parents Across India",
    ctaType: "enroll",
    title: "Online Maths Tutor for Class 6–12 — Live 1-on-1 Across India",
    subtitle:
      "Learn Maths From Home With a Tutor Matched to Your Board, Level and Timings.",
    description:
      "Find an online maths tutor for Class 6 to 12. Share your class, board and weak chapters, and Inquisitive Mind Academy matches a live 1-on-1 tutor, with a trial class before you pay.",
    coverImage: "/services/online-maths-tutor/cover.webp",

    trustBadges: [
      "Live 1-on-1 Online Lessons",
      "Class 6–12, All Major Boards",
      "Profile-Checked Tutors",
      "Trial Class First",
    ],

    briefOverview: {
      summary:
        "Online maths only works when a real tutor watches you work a problem and stops you at the step where it went wrong. Recorded videos and apps cannot do that. Inquisitive Mind Academy teaches live online across India, with home tutoring in the Tricity for families who want it. You share the class, board, weak chapters and timings once, and we match a tutor who teaches that syllabus. Lessons are 1-on-1 on video: the tutor solves on a digital whiteboard or on paper held to the camera while you write alongside. Start with a trial class on a chapter you find hard, then decide.",
      highlights: [
        "Live 1-on-1 lessons, not recorded videos or app drills",
        "CBSE, ICSE, ISC and state-board syllabi for Class 6 to 12",
        "Learn from home anywhere in India, with evening and weekend slots",
        "A trial class first, so you judge the tutor before you pay",
      ],
    },

    quickInfo: {
      duration: "Ongoing — Sessions Set by You",
      mode: "100% Live Online (1-on-1)",
      level: "Class 6–12 Maths",
      batchSize: "1-on-1 (Small Group on Request)",
      certification: "Board-Aligned Syllabus Support",
    },

    howItWorks: [
      {
        step: "01",
        title: "Tell Us Class, Board & Weak Chapters",
        desc: "Share the class, school board, the chapters that cause trouble and the days you are free. Mention if you want evening or weekend lessons.",
      },
      {
        step: "02",
        title: "Get Matched With a Maths Tutor",
        desc: "We match a tutor who teaches your class and syllabus, based on a profile check and a short demo before the tutor ever reaches you.",
      },
      {
        step: "03",
        title: "Attend a Trial Class on a Hard Topic",
        desc: "The trial uses a chapter you actually struggle with, so you see how the tutor explains it. If the style does not suit, tell us and we look for a better match.",
      },
      {
        step: "04",
        title: "Start Weekly Lessons With Practice",
        desc: "Lessons combine concept teaching with practice questions and short checks, and you can add more sessions or another subject later.",
      },
    ],

    whatsCovered: [
      {
        title: "Class 6–8: Strong Foundations",
        desc: "Fractions, ratios, basic algebra, geometry and mental arithmetic, so the habits that cause trouble later are fixed early.",
      },
      {
        title: "Class 9–10: School Exams & Boards",
        desc: "Algebra, geometry, trigonometry, mensuration, statistics and probability, with board-style answer writing and timed practice.",
      },
      {
        title: "Class 11–12: Algebra, Calculus & Beyond",
        desc: "Functions, matrices, calculus, vectors and probability for senior-school and board preparation.",
      },
      {
        title: "Doubt Solving & Homework Support",
        desc: "Questions from school homework or worksheets worked through step by step, so you learn the method and not only the answer.",
      },
      {
        title: "Test & Exam Revision",
        desc: "Chapter-wise revision and practice papers before unit tests, half-yearlies and annual exams.",
      },
    ],

    whyChooseUs: [
      {
        title: "A Tutor Who Watches You Solve",
        desc: "Mistakes in maths hide in the middle of a solution. A live tutor sees your working as you write and corrects the exact step, which no recorded video can do.",
      },
      {
        title: "Matched by Board and Class",
        desc: "A tutor who is excellent at Class 12 calculus may not suit a Class 7 beginner. We match by class, board and your specific weak areas.",
      },
      {
        title: "Only a Device and Pen and Paper Needed",
        desc: "A phone, tablet or laptop with video, a stable connection and a notebook is enough. The tutor handles the whiteboard side.",
      },
      {
        title: "Home Tutor Option in the Tricity",
        desc: "In Chandigarh, Mohali and Panchkula, you can switch between online and home lessons with the same matching process.",
      },
    ],

    pricing: {
      planName: "Online Maths Tutor — Fee Plan",
      fee: "Contact for Fee Plan",
      originalFee: "",
      duration: "Monthly, Based on Sessions per Week",
      includes: [
        "Live 1-on-1 online lessons",
        "Tutor matched to your class and board",
        "Trial class on a topic you find hard",
        "Evening and weekend timings",
      ],
      discountNote:
        "Fees depend on the class, 1-on-1 or small group, and sessions per week, and senior classes usually cost more. Our tuition fees guide shows how to estimate a monthly figure.",
      pricePageLink: "/blogs/home-tuition-fees-in-chandigarh-cost-guide",
      pricePageTitle: "Read the Tuition Fees Guide",
    },

    tutorCallout: {
      title: "Are You a Maths Tutor?",
      description:
        "Teach live online and get matched with students across India and the Tricity.",
      buttonText: "Apply as an Online Tutor",
      link: "/services/online-tutor-jobs",
    },

    faq: [
      {
        question: "How does an online maths tutor work?",
        answer:
          "You join a live video lesson with your matched tutor. The tutor explains on a digital whiteboard or on paper held to the camera, you solve problems in your own notebook, and the tutor corrects your working in real time. Between lessons you get practice questions to try on your own.",
      },
      {
        question: "Is online maths tuition effective?",
        answer:
          "Yes, when the lessons are live, 1-on-1 and focused on your child's gaps. It works less well when it is a recorded video or an app that never sees your working. A trial class tells you quickly whether the format suits your child.",
      },
      {
        question: "Who is the best online maths tutor?",
        answer:
          "There is no single best tutor. The best one is the one who teaches your child's board and class, explains clearly, finds the real gap in a trial class and gives regular practice. Our guide to choosing an online maths tutor lists seven checks to use.",
      },
      {
        question: "How much do classes cost?",
        answer:
          "Online maths tuition fees depend on the class level, format (1-on-1 or small group), and learning mode. Contact us for current fees — every batch starts with a free trial class.",
      },
      {
        question: "Can I find a maths tutor near me who also teaches online?",
        answer:
          "If you live in Chandigarh, Mohali or Panchkula, we can match a home tutor close to you, and you can switch to online lessons during exams or travel. If you live elsewhere in India, online lessons give you the same matching and trial class.",
      },
      {
        question: "What do I need to start online maths classes?",
        answer:
          "A phone, tablet or laptop with a camera, a stable internet connection, a quiet place to sit and a notebook and pen. The tutor provides the digital whiteboard.",
      },
      {
        question: "Is an online maths tutor better than a maths app or recorded videos?",
        answer:
          "For most students, yes. Apps and videos explain a method but cannot see where you went wrong, so errors repeat. A live tutor spots the exact step and fixes it, which matters most for students who are stuck.",
      },
      {
        question: "Can online lessons help a child who is weak in maths?",
        answer:
          "Yes. A 1-on-1 tutor can go back to earlier concepts without the embarrassment of slowing a class down. The trial class is built around a topic your child finds hard, so you can see how the tutor handles a weak area.",
      },
      {
        question: "Which classes and boards do you cover?",
        answer:
          "Class 6 to 12 for CBSE, ICSE, ISC and state boards including Punjab and Haryana. Mention your board and class when you request a tutor so we match the right syllabus.",
      },
      {
        question: "Do you teach Vedic maths?",
        answer:
          "Our focus is school maths for Class 6 to 12. If you want Vedic maths techniques alongside it, mention that in your request and we will confirm what a tutor can offer.",
      },
    ],

    areasWeServe: [
      { city: "Online across India", center: "Live Online From Anywhere", href: "/services/online-maths-tutor" },
      { city: "Chandigarh", center: "Home & Online Maths Tutors", href: "/services/maths-science-tutor-chandigarh" },
      { city: "Mohali", center: "Home & Online Tuition", href: "/locations/home-tuition-mohali" },
      { city: "Panchkula", center: "Home & Online Tuition", href: "/locations/home-tuition-panchkula" },
    ],

    relatedServices: [
      "online-maths-tuition-class-10",
      "online-maths-tuition-class-12",
      "maths-science-tutor-chandigarh",
      "home-tutor-chandigarh",
    ],

    relatedBlogs: [
      "best-online-maths-tutor-in-india-how-to-choose",
      "home-tuition-fees-in-chandigarh-cost-guide",
    ],

    finalCta: {
      title: "Book a Trial Class With an Online Maths Tutor",
      description:
        "Share your class, board and the chapters that trouble you, and we will match a tutor and set up a trial class.",
      buttonText: "Request a Maths Tutor",
      whatsappMsg:
        "Hi Inquisitive Mind Academy! I want an online maths tutor. Class: __, Board: __, Weak chapters: __.",
    },

    seo: {
      title: "Online Maths Tutor India (Class 6–12) — Live 1-on-1",
      // 51 characters
      description:
        "Hire an online maths tutor for Class 6–12 across India. Live 1-on-1 lessons matched to CBSE, ICSE or state boards, weak-chapter focus & free trial class.",
      // 153 characters
      keywords: [
        "online maths tutor",
        "online maths teacher",
        "online maths classes",
        "online maths coaching",
        "private online maths tutor",
        "online maths tutor India",
        "maths tutor near me",
        "online maths tuition near me",
      ],
    },
  },

  {
    slug: "online-maths-tuition-class-10",
    category: "student",
    targetAudience: "For Class 9 & 10 Students Preparing for School Exams and Boards",
    ctaType: "enroll",
    title: "Online Maths Tuition for Class 9 & 10 — CBSE, ICSE & State Boards",
    subtitle:
      "Fix Class 9 Gaps, Learn to Score Marks for Steps, and Walk Into Boards With Timed Practice.",
    description:
      "Online maths tuition for Class 9 and Class 10 with a live 1-on-1 tutor. Algebra, geometry, trigonometry and board-style answer writing for CBSE, ICSE, Punjab and Haryana boards.",
    coverImage: "/services/online-maths-tuition-class-10/cover.webp",

    trustBadges: [
      "Class 9 & 10 Specialists",
      "CBSE, ICSE, PSEB & HBSE",
      "Live 1-on-1 Lessons",
      "Trial Class on a Weak Chapter",
    ],

    briefOverview: {
      summary:
        "Class 9 builds the algebra and geometry that Class 10 then tests, and a gap left in Class 9 usually turns into lost marks a year later. Our online maths tuition for Class 9 and 10 starts with a short diagnostic to find which chapters are shaky, then works through your board's syllabus in the order that matters before school tests and boards. Lessons are live and 1-on-1, so the tutor sees every line you write and corrects habits that cost marks, such as skipped steps, missing units and untidy working. Students across India join from home, and Tricity families can switch to a home tutor.",
      highlights: [
        "Starts with a diagnostic, so Class 9 gaps are fixed before they reach Class 10",
        "Step-by-step answer writing practice, because boards reward working, not just answers",
        "CBSE, ICSE, Punjab Board and Haryana Board syllabi",
        "Timed practice papers before school tests and pre-boards",
      ],
    },

    quickInfo: {
      duration: "Flexible — Plan Backwards From Your Exam Date",
      mode: "100% Live Online (1-on-1)",
      level: "Class 9 & 10 Maths",
      batchSize: "1-on-1",
      certification: "Board-Aligned (CBSE / ICSE / PSEB / HBSE)",
    },

    howItWorks: [
      {
        step: "01",
        title: "Diagnostic on Class 9 and 10 Topics",
        desc: "A short set of questions across algebra, geometry and trigonometry shows which chapters need rebuilding and which only need practice.",
      },
      {
        step: "02",
        title: "Chapter Plan Built Around Your Exam Dates",
        desc: "Share your school test and board dates. The tutor plans the weak chapters first, then revision, so nothing is left for the last week.",
      },
      {
        step: "03",
        title: "Learn, Then Write the Answer the Examiner Wants",
        desc: "Each chapter pairs concept teaching with questions solved in board format, with formulas stated, steps shown and units written.",
      },
      {
        step: "04",
        title: "Timed Papers and Revision",
        desc: "Closer to the exam, timed practice papers and error review make speed and accuracy habits automatic.",
      },
    ],

    whatsCovered: [
      {
        title: "Algebra",
        desc: "Polynomials, linear and quadratic equations and progressions, with the common mistakes in factorising and sign handling targeted directly.",
      },
      {
        title: "Geometry & Coordinate Geometry",
        desc: "Triangles, circles and coordinate geometry, with proofs and diagrams practised in the format examiners expect.",
      },
      {
        title: "Trigonometry",
        desc: "Ratios, identities and heights-and-distances problems, with a method for drawing the right diagram first.",
      },
      {
        title: "Mensuration, Statistics & Probability",
        desc: "Surface areas, volumes, mean, median, mode and probability, including the word problems that trip students up.",
      },
      {
        title: "Answer Writing for Boards",
        desc: "How to present steps, state formulas, label diagrams and budget time across sections so marks are not lost on presentation.",
      },
      {
        title: "Standard or Basic? Guidance for CBSE Class 10",
        desc: "Your tutor can help you weigh the Standard and Basic papers against your plans for Class 11 maths, though your school's rules make the final call.",
      },
    ],

    whyChooseUs: [
      {
        title: "Gaps Fixed at the Root",
        desc: "If trigonometry fails because ratios were never clear, more practice will not help. The tutor goes back to the missing idea first.",
      },
      {
        title: "Marks Come From Steps",
        desc: "A correct answer with missing working loses marks. Lessons train you to write solutions the way a board paper rewards.",
      },
      {
        title: "Syllabus Order That Matches Your School",
        desc: "Tell us where your school has reached, and the tutor runs in step with it so tuition supports classwork instead of competing with it.",
      },
      {
        title: "Practice That Is Timed and Reviewed",
        desc: "Timed papers are followed by a review of every lost mark, so you see whether the cause was concept, speed or carelessness.",
      },
    ],

    pricing: {
      planName: "Class 9 & 10 Online Maths — Fee Plan",
      fee: "Contact for Fee Plan",
      originalFee: "",
      duration: "Monthly, Based on Sessions per Week",
      includes: [
        "Live 1-on-1 online lessons",
        "Diagnostic and chapter-wise plan",
        "Board-format practice and timed papers",
        "Trial class on a weak chapter",
      ],
      discountNote:
        "Fees depend on the class, sessions per week and how close boards are. Our fees guide explains how to estimate a monthly cost before you enquire.",
      pricePageLink: "/blogs/home-tuition-fees-in-chandigarh-cost-guide",
      pricePageTitle: "Read the Tuition Fees Guide",
    },

    tutorCallout: {
      title: "Are You a Maths Tutor?",
      description:
        "Teach Class 9 and 10 maths online and get matched with students across India.",
      buttonText: "Apply as an Online Tutor",
      link: "/services/online-tutor-jobs",
    },

    faq: [
      {
        question: "Is online maths tuition good for Class 10 boards?",
        answer:
          "Yes, if lessons are live and 1-on-1 and include board-style practice. The tutor can see your working, correct step errors and run timed papers, which are the things that move board marks.",
      },
      {
        question: "When should we start online maths tuition for Class 10?",
        answer:
          "Ideally several months before boards, so weak chapters get rebuilt before revision begins. Starting earlier in the academic year also lets the tutor run alongside school instead of cramming. Late starters can still focus on the highest-value chapters.",
      },
      {
        question: "Should my child take Maths Standard or Basic in CBSE Class 10?",
        answer:
          "It depends on your child's plans for Class 11. Students who want to study maths further usually need the Standard paper, but your school's rules decide. Discuss it with the school, and your tutor can help you judge whether the Standard paper is realistic.",
      },
      {
        question: "Can a tutor fix Class 9 maths gaps now?",
        answer:
          "Yes. The first lessons target the Class 9 concepts that Class 10 depends on, such as algebraic identities and geometry basics, before moving on to new chapters.",
      },
      {
        question: "How many sessions a week does Class 10 maths need?",
        answer:
          "Most students do well with two to three sessions a week, plus practice between lessons. Your tutor adjusts the number as exams approach.",
      },
      {
        question: "Do you cover ICSE Class 10 maths?",
        answer:
          "Yes. Mention ICSE when you request a tutor, and we match one who teaches that syllabus and paper pattern.",
      },
      {
        question: "Do you have tutors for Punjab Board and Haryana Board Class 10?",
        answer:
          "We match tutors for PSEB and HBSE depending on availability. Mention your board in the request so we can confirm a match.",
      },
      {
        question: "Can I book a tutor for just trigonometry or one weak chapter?",
        answer:
          "Yes. You can book a short set of lessons focused on a single chapter and extend later if you need more.",
      },
      {
        question: "Is online tuition better than a Class 10 coaching class?",
        answer:
          "Coaching suits students who understand lessons and need group practice. Online 1-on-1 tuition suits students who are stuck, need a different pace or want their written working checked. Many students use a tutor to fix weak chapters alongside school.",
      },
      {
        question: "How do I know my child is improving?",
        answer:
          "Watch the trial class, compare school test scores over a few weeks, and ask the tutor for short progress notes. Improvement shows first in fewer step errors and faster attempts, then in marks.",
      },
      {
        question: "Does writing on a tablet or paper on camera work for maths?",
        answer:
          "Yes. The tutor can solve on a digital whiteboard, and you can write in your notebook and hold it to the camera for corrections.",
      },
      {
        question: "How much do classes cost?",
        answer:
          "Class 9 and 10 online maths tuition fees depend on the class, sessions, and learning mode. Contact us for current fees — every batch starts with a free trial class.",
      },
    ],

    areasWeServe: [
      { city: "Online across India", center: "Live Online From Anywhere", href: "/services/online-maths-tuition-class-10" },
      { city: "Chandigarh", center: "Home & Online Maths Tutors", href: "/services/maths-science-tutor-chandigarh" },
      { city: "Mohali", center: "Home & Online Tuition", href: "/locations/home-tuition-mohali" },
      { city: "Panchkula", center: "Home & Online Tuition", href: "/locations/home-tuition-panchkula" },
    ],

    relatedServices: [
      "online-maths-tutor",
      "online-maths-tuition-class-12",
      "maths-science-tutor-chandigarh",
    ],

    relatedBlogs: [
      "best-online-maths-tutor-in-india-how-to-choose",
      "home-tuition-fees-in-chandigarh-cost-guide",
    ],

    finalCta: {
      title: "Book a Class 9 or 10 Maths Trial",
      description:
        "Tell us the class, board and weakest chapters, and we will match a tutor and set up a trial lesson.",
      buttonText: "Request a Class 10 Maths Tutor",
      whatsappMsg:
        "Hi Inquisitive Mind Academy! I want online maths tuition for Class 9/10. Class: __, Board: __, Weak chapters: __.",
    },

    seo: {
      title: "Online Maths Tuition Class 9 & 10 — CBSE, ICSE & State",
      // 54 characters
      description:
        "Online maths tuition for Class 9 and 10 across CBSE, ICSE and state boards. Live 1-on-1 coaching, step-by-step board paper practice & a free trial class.",
      // 153 characters
      keywords: [
        "online maths tuition class 10",
        "online maths tutor for class 10",
        "online maths classes for class 10",
        "online maths tutor for class 9",
        "online maths classes for class 9",
        "class 10 maths tuition",
        "CBSE class 10 maths online tutor",
        "ICSE class 10 maths online tuition",
      ],
    },
  },

  {
    slug: "online-maths-tuition-class-12",
    category: "student",
    targetAudience: "For Class 11 & 12 Students Preparing for Boards and Pre-Boards",
    ctaType: "enroll",
    title: "Online Maths Tuition for Class 12 — CBSE, ISC & State Boards",
    subtitle:
      "Calculus, Algebra and Vectors Explained Live, With Practice Built for Board Marks.",
    description:
      "Online maths tuition for Class 12 with a live 1-on-1 tutor. Calculus, matrices, vectors and probability for CBSE, ISC, Punjab and Haryana boards, with pre-board practice and a trial class.",
    coverImage: "/services/online-maths-tuition-class-12/cover.webp",

    trustBadges: [
      "Class 11 & 12 Maths",
      "CBSE, ISC, PSEB & HBSE",
      "Live 1-on-1 Lessons",
      "Pre-Board Practice",
    ],

    briefOverview: {
      summary:
        "Class 12 maths gives you one year to master topics that build on each other, and a weak Class 11 base shows up first in calculus. Our online maths tuition for Class 12 gives you a live 1-on-1 tutor who explains why a method works, then makes you apply it until you can do it without help. The plan starts with a quick check on Class 11 foundations such as trigonometric identities, sequences and limits, then moves through calculus, algebra, vectors and probability with practice built for board marks. Students across India join from home, and families in the Tricity can pair online lessons with home visits.",
      highlights: [
        "Rebuilds shaky Class 11 foundations before they block Class 12 calculus",
        "Concept-first explanations, then problems from easy to board level",
        "CBSE, ISC, Punjab Board and Haryana Board syllabi",
        "Pre-board practice and revision plans from your tutor",
      ],
    },

    quickInfo: {
      duration: "Flexible — One Academic Year or Short Revision Blocks",
      mode: "100% Live Online (1-on-1)",
      level: "Class 11 & 12 Maths",
      batchSize: "1-on-1",
      certification: "Board-Aligned (CBSE / ISC / PSEB / HBSE)",
    },

    howItWorks: [
      {
        step: "01",
        title: "Check Class 11 Foundations",
        desc: "A short set of questions on identities, sequences, limits and functions shows what to repair before the Class 12 chapters stack on top.",
      },
      {
        step: "02",
        title: "Unit-by-Unit Plan",
        desc: "Share your school's pace, test dates and pre-board schedule. The tutor sequences calculus, algebra, vectors and probability to match.",
      },
      {
        step: "03",
        title: "Concept, Then Problems Up to Board Level",
        desc: "Each topic begins with why the method works, then moves from simple drills to the longer questions that decide the paper.",
      },
      {
        step: "04",
        title: "Pre-Board Papers and Final Revision",
        desc: "In the last months, timed papers, error analysis and a revision plan prepare you for the board exam.",
      },
    ],

    whatsCovered: [
      {
        title: "Calculus",
        desc: "Limits, continuity, derivatives and their applications, then integrals and differential equations, with methods chosen for accuracy under time pressure.",
      },
      {
        title: "Algebra: Matrices & Determinants",
        desc: "Operations, inverses, determinants and systems of equations, with attention to the routine mistakes that cost full questions.",
      },
      {
        title: "Relations, Functions & Inverse Trigonometry",
        desc: "Definitions, types of functions and inverse trigonometric functions, taught through graphs and examples instead of memorised rules.",
      },
      {
        title: "Vectors & Three-Dimensional Geometry",
        desc: "Vector algebra, lines and planes in space, with diagram drawing practised so the geometry becomes visible.",
      },
      {
        title: "Probability",
        desc: "Conditional probability, Bayes' theorem and distributions, with word problems practised until setup becomes automatic.",
      },
      {
        title: "Pre-Board & Board Paper Strategy",
        desc: "How to read the paper, order your attempts, manage time and avoid careless losses on questions you know.",
      },
    ],

    whyChooseUs: [
      {
        title: "Explains Why, Not Just How",
        desc: "Calculus rewards understanding. Your tutor shows why a rule works, which makes unfamiliar board questions approachable.",
      },
      {
        title: "Class 11 Gaps Found Early",
        desc: "Many Class 12 struggles trace back to a Class 11 idea. Checking foundations first prevents wasted weeks.",
      },
      {
        title: "Ready for Your Board's Paper Style",
        desc: "CBSE, ISC and state boards differ in emphasis and format. Tell us your board and the tutor practises that pattern.",
      },
      {
        title: "Flexible: Full Year or Short Blocks",
        desc: "Book a full-year plan, or a few weeks before pre-boards focused on the units where you lose the most marks.",
      },
    ],

    pricing: {
      planName: "Class 12 Online Maths — Fee Plan",
      fee: "Contact for Fee Plan",
      originalFee: "",
      duration: "Monthly, Based on Sessions per Week",
      includes: [
        "Live 1-on-1 online lessons",
        "Foundation check and unit-by-unit plan",
        "Board-level practice and pre-board papers",
        "Trial class on a topic you find hard",
      ],
      discountNote:
        "Fees depend on sessions per week and the stage of the year, and senior-class tutors usually charge more than middle-school tutors. Our fees guide explains how to estimate a monthly figure.",
      pricePageLink: "/blogs/home-tuition-fees-in-chandigarh-cost-guide",
      pricePageTitle: "Read the Tuition Fees Guide",
    },

    tutorCallout: {
      title: "Are You a Maths Tutor?",
      description:
        "Teach senior-school maths online and get matched with Class 11 and 12 students.",
      buttonText: "Apply as an Online Tutor",
      link: "/services/online-tutor-jobs",
    },

    faq: [
      {
        question: "Can an online tutor handle Class 12 calculus?",
        answer:
          "Yes. Calculus is well suited to live online teaching because the tutor can sketch graphs and work derivations step by step on a digital whiteboard while you follow and then try similar problems yourself.",
      },
      {
        question: "Is it too late to start maths tuition in Class 12?",
        answer:
          "Not usually. Starting earlier is better, but a focused plan on the highest-value units can still help. Tell us your exam dates when you request a tutor so the plan is built backward from them.",
      },
      {
        question: "My Class 11 maths was weak. Can that be fixed now?",
        answer:
          "Yes, often quickly if the gap is a few core ideas such as trigonometric identities or functions. The first lessons check those foundations and repair them before moving on to Class 12 topics.",
      },
      {
        question: "Is there a difference between CBSE, ISC and state board Class 12 maths tuition?",
        answer:
          "The core topics overlap, but emphasis, question style and marking differ. Tell us your board so your tutor practises the right paper pattern.",
      },
      {
        question: "Can the tutor help with CUET or JEE-style maths too?",
        answer:
          "Our tutors teach board maths first. If you also want entrance-exam practice such as CUET, mention it in your request and we will confirm what a tutor can cover.",
      },
      {
        question: "What if my school offers Applied Mathematics instead of core maths?",
        answer:
          "Tell us which paper you take. We match a tutor who teaches the syllabus of the subject your school has chosen.",
      },
      {
        question: "How many hours a week does Class 12 maths need?",
        answer:
          "Most students do well with two to three lessons a week plus regular practice on their own. Your tutor can increase the sessions before pre-boards.",
      },
      {
        question: "Can the tutor help with pre-board preparation?",
        answer:
          "Yes. Closer to the pre-boards the lessons shift to timed papers, error analysis and a revision plan for the units where you lose the most marks.",
      },
      {
        question: "Is online or home tuition better for Class 12?",
        answer:
          "Most Class 12 students adapt well to online lessons because the content is conceptual and works on a shared whiteboard. Home tuition in the Tricity is available if you prefer face-to-face help.",
      },
      {
        question: "Why does Class 12 maths tuition cost more than lower classes?",
        answer:
          "Senior-class maths needs a tutor with deeper subject knowledge, and board-year lessons are in higher demand. Our fees guide explains the factors, and we quote a fee based on the tutor we match.",
      },
      {
        question: "How much do classes cost?",
        answer:
          "Class 12 maths tuition fees depend on the level, subjects, and mode (live online or Tricity home tuition). Contact us for current fees — every batch starts with a free trial class.",
      },
    ],

    areasWeServe: [
      { city: "Online across India", center: "Live Online From Anywhere", href: "/services/online-maths-tuition-class-12" },
      { city: "Chandigarh", center: "Home & Online Maths Tutors", href: "/services/maths-science-tutor-chandigarh" },
      { city: "Mohali", center: "Home & Online Tuition", href: "/locations/home-tuition-mohali" },
      { city: "Panchkula", center: "Home & Online Tuition", href: "/locations/home-tuition-panchkula" },
    ],

    relatedServices: [
      "online-maths-tutor",
      "online-maths-tuition-class-10",
      "maths-science-tutor-chandigarh",
    ],

    relatedBlogs: [
      "best-online-maths-tutor-in-india-how-to-choose",
      "home-tuition-fees-in-chandigarh-cost-guide",
    ],

    finalCta: {
      title: "Book a Class 12 Maths Trial",
      description:
        "Share your board, current chapter and exam dates, and we will match a tutor and set up a trial lesson.",
      buttonText: "Request a Class 12 Maths Tutor",
      whatsappMsg:
        "Hi Inquisitive Mind Academy! I want online maths tuition for Class 12. Board: __, Weak units: __, Exam date: __.",
    },

    seo: {
      title: "Online Maths Tuition Class 12 — CBSE, ISC & State Boards",
      // 56 characters
      description:
        "Live 1-on-1 online maths tuition for Class 12 CBSE, ISC and state boards for calculus, algebra, vectors & pre-boards. Start with a free trial class.",
      // 148 characters
      keywords: [
        "online maths tuition class 12",
        "online maths tutor for class 12",
        "online maths classes for class 12",
        "class 12 maths tutor online",
        "CBSE class 12 maths online tuition",
        "class 12 calculus tutor online",
        "ISC class 12 maths tutor",
      ],
    },
  },

  // ==========================================
  // TEACHER / TUTOR SERVICES (Jobs & Hiring)
  // ==========================================
  {
    slug: "french-tutor-jobs-chandigarh",
    category: "teacher",
    targetAudience: "For French Teachers & Tutors",
    ctaType: "apply",
    title: "French Tutor Jobs in Chandigarh | Inquisitive Mind Academy",
    subtitle: "Teach French — Home, Online, or Both. Get Matched With Students.",
    description:
      "Apply as a French tutor with Inquisitive Mind Academy and get matched with students across Chandigarh, Mohali, and online. Flexible hours, home or online teaching, and steady student referrals.",
    coverImage:
      "/services/french-tutor-jobs-chandigarh/cover.webp",

    trustBadges: [
      "Flexible Teaching Hours",
      "Home & Online Assignments",
      "Steady Student Referrals",
      "Freshers & Experienced Welcome",
    ],

    briefOverview: {
      summary:
        "Whether you're an experienced French faculty member or a passionate speaker starting out, Inquisitive Mind Academy connects qualified French tutors with students actively looking for classes in Chandigarh, Mohali, and online. Set your own availability, teach the way you prefer — home visits or live online — and we handle finding you students.",
      highlights: [
        "Teach home tuition, online classes, or both — your choice",
        "Work part-time, full-time, or freelance around your schedule",
        "Get matched with pre-screened students actively searching for a French tutor",
        "Open to freshers, experienced teachers, and DELF/DALF qualified candidates",
      ],
    },

    quickInfo: {
      duration: "Flexible — Part-Time, Full-Time, or Freelance",
      mode: "Home Tuition & Live Online",
      level: "Teach A1 to C2 (Based on Your Expertise)",
      batchSize: "1-on-1 & Small Group Batches",
      certification: "DELF/DALF Certification Preferred",
    },

    howItWorks: [
      {
        step: "01",
        title: "Apply as a Tutor",
        desc: "Share your French proficiency level, teaching experience, and whether you prefer home tuition, online, or both.",
      },
      {
        step: "02",
        title: "Profile & Demo Evaluation",
        desc: "We review your profile and conduct a brief conversational evaluation to match you with suitable student levels.",
      },
      {
        step: "03",
        title: "Receive Student Assignments",
        desc: "Once onboarded, receive student match notifications in your preferred area or online schedule.",
      },
    ],

    whatsCovered: [
      {
        title: "Home Tuition Opportunities",
        desc: "Teach students directly at their homes across Chandigarh, Mohali, and Panchkula.",
      },
      {
        title: "Online Teaching, From Anywhere",
        desc: "Teach live online classes to students across India, Canada, and UAE on flexible schedules.",
      },
      {
        title: "Beginner to Exam-Prep Batches",
        desc: "Teach conversational French, school-level coaching, or specialize in DELF/TEF/TCF exam preparation.",
      },
      {
        title: "Part-Time or Full-Time Freedom",
        desc: "Pick up a few hours a week alongside other work, or build a full-time freelance teaching portfolio.",
      },
    ],

    whyChooseUs: [
      {
        title: "We Bring Students To You",
        desc: "No need to post ads or chase leads. We match you directly with paying students.",
      },
      {
        title: "Teach Your Way",
        desc: "Choose home visits, online sessions, or both — and set the hours that fit your lifestyle.",
      },
      {
        title: "Open to Freshers Too",
        desc: "New to teaching? We welcome freshers alongside experienced faculty, with guidance to get started confidently.",
      },
      {
        title: "Competitive Payouts",
        desc: "Earn lucrative hourly or batch-based payouts paid reliably and transparently.",
      },
    ],

    pricing: {
      planName: "Tutor Earnings Structure",
      fee: "Based on Subject, Mode & Experience",
      originalFee: "",
      duration: "Paid Per Session / Per Batch",
      includes: [
        "Home Tuition Session Rates",
        "Online Class Session Rates",
        "Group Batch Teaching Terms",
        "Exam-Prep Batch Teaching (DELF/TEF/TCF)",
      ],
      discountNote: "Earnings depend on mode (home/online), batch size, and your experience level. Discuss details during onboarding.",
      pricePageLink: "/services/french-tutor-jobs-chandigarh",
      pricePageTitle: "Apply to Discuss Your Earning Potential",
    },

    tutorCallout: {
      title: "Looking for French Classes Instead?",
      description: "If you're a student looking to learn French — not teach it — check out our student courses.",
      buttonText: "Find Student Courses",
      link: "/services/french-classes-chandigarh",
    },

    faq: [
      {
        question: "How do I become a French teacher with Inquisitive Mind Academy?",
        answer:
          "Apply through our tutor application form, sharing your French proficiency level and teaching experience. We review applications and conduct a short evaluation before matching you with students.",
      },
      {
        question: "Are there French tutor jobs near me in Chandigarh?",
        answer:
          "Yes, we match tutors with students for home tuition across Chandigarh, Mohali, and Panchkula. Online teaching is also available if you prefer remote work.",
      },
      {
        question: "Can I find online French teacher jobs from outside Chandigarh?",
        answer:
          "Yes! Online French teaching roles are open to tutors located anywhere in India or abroad.",
      },
      {
        question: "Are there French tutor jobs for freshers?",
        answer:
          "Yes, strong spoken French and enthusiasm for teaching matter most. We welcome freshers alongside experienced educators.",
      },
    ],

    areasWeServe: [
      { city: "Chandigarh", center: "All Sectors (Home & Online)", href: "/services/french-tutor-jobs-chandigarh" },
      { city: "Mohali", center: "All Phases & Sectors", href: "/locations/home-tutor-jobs-mohali" },
      { city: "Home Tuition Jobs", center: "All School Subjects", href: "/services/home-tutor-jobs-chandigarh" },
      { city: "Online Global", center: "Work From Anywhere", href: "/services/online-french-tutor-jobs" },
    ],

    relatedServices: [
      "online-french-tutor-jobs",
      "home-tutor-jobs-chandigarh",
      "online-tutor-jobs",
    ],

    relatedBlogs: [
      "home-tutor-salary-in-chandigarh-how-much-can-you-earn",
      "french-classes-fees-in-chandigarh-cost-guide",
    ],

    finalCta: {
      title: "Apply as a French Tutor Today",
      description:
        "Share your details and teaching preferences — home, online, or both — and join our growing educator network.",
      buttonText: "Apply as a Tutor Now",
      whatsappMsg: "Hi Inquisitive Mind Academy! I want to apply as a French tutor. Please share the application process.",
    },

    seo: {
      title: "French Tutor Jobs in Chandigarh | Inquisitive Mind Academy",
      description:
        "French tutor jobs in Chandigarh — home tuition and online teaching opportunities. Open to freshers and experienced faculty. Flexible hours, steady student matches.",
      keywords: [
        "French tutor jobs Chandigarh",
        "French tutor jobs near me",
        "French jobs in Chandigarh",
        "Online French teacher jobs",
        "How to become a French teacher",
      ],
    },
  },
  {
    slug: "online-french-tutor-jobs",
    category: "teacher",
    targetAudience: "For Remote & Online French Teachers",
    ctaType: "apply",
  title: "Online French Tutor Jobs | Inquisitive Mind Academy",
    subtitle: "Teach French Online to Students in India & Worldwide. Flexible Hours, Steady Matches.",
    description:
      "Apply as an online French tutor with Inquisitive Mind Academy and get matched with students across India and worldwide. Teach from home on your own schedule — freshers and experienced tutors welcome.",
    coverImage:
      "/services/online-french-tutor-jobs/cover.webp",

    trustBadges: [
      "100% Remote — Work From Anywhere",
      "Flexible Hours",
      "Steady Student Referrals",
      "Freshers & Experienced Welcome",
    ],

    briefOverview: {
      summary:
        "Looking for online French teacher jobs you can do from home? Inquisitive Mind Academy connects qualified French tutors with students across India and worldwide who are actively searching for online classes. Set your own hours, teach from anywhere, and we handle finding you students.",
      highlights: [
        "Teach live online — no commute, no fixed classroom",
        "Work part-time, full-time, or freelance around your schedule",
        "Get matched with pre-screened students actively searching for an online French tutor",
        "Open to freshers, experienced teachers, and DELF/TEF/TCF-qualified candidates",
      ],
    },

    quickInfo: {
      duration: "Flexible — Part-Time, Full-Time, or Freelance",
      mode: "100% Live Online",
      level: "Teach A1 to C2 (Based on Your Expertise)",
      batchSize: "1-on-1 & Small Group Batches",
      certification: "DELF/DALF Certification Preferred",
    },

    howItWorks: [
      {
        step: "01",
        title: "Apply as an Online Tutor",
        desc: "Share your French proficiency level, teaching experience, and preferred online teaching hours.",
      },
      {
        step: "02",
        title: "Profile & Demo Evaluation",
        desc: "We review your profile and conduct a brief conversational evaluation to match you with suitable student levels.",
      },
      {
        step: "03",
        title: "Receive Student Assignments",
        desc: "Once onboarded, receive student match notifications and start teaching live online on your own schedule.",
      },
    ],

    whatsCovered: [
      {
        title: "Teach Students Across India & Worldwide",
        desc: "Get matched with students from India, Canada, UAE, and beyond — no location restrictions.",
      },
      {
        title: "Freelance or Structured Teaching",
        desc: "Work as an independent freelance French teacher or take on a steady part-time/full-time online teaching role.",
      },
      {
        title: "Beginner to Exam-Prep Batches",
        desc: "Teach conversational French, French for adults and kids, or specialize in DELF/TEF/TCF exam preparation online.",
      },
      {
        title: "Freshers Welcome",
        desc: "New to online teaching? We guide freshers through onboarding alongside experienced faculty.",
      },
    ],

    whyChooseUs: [
      {
        title: "We Bring Students To You",
        desc: "No need to advertise on freelance platforms or chase leads — we match you directly with paying students.",
      },
      {
        title: "Work From Anywhere",
        desc: "Teach from home, another city, or another country — all you need is a stable internet connection.",
      },
      {
        title: "Open to Freshers Too",
        desc: "Passionate about French but new to teaching? We welcome freshers with guidance to get started confidently.",
      },
      {
        title: "Competitive Payouts",
        desc: "Earn reliable hourly or batch-based payouts, paid transparently for every session.",
      },
    ],

    pricing: {
      planName: "Online Tutor Earnings Structure",
      fee: "Based on Subject, Mode & Experience",
      originalFee: "",
      duration: "Paid Per Session / Per Batch",
      includes: [
        "Online 1-on-1 Session Rates",
        "Online Group Batch Rates",
        "Exam-Prep Batch Teaching (DELF/TEF/TCF)",
        "Clear Payout Terms Explained at Onboarding",
      ],
      discountNote: "Earnings depend on batch size, student level, and your experience. Discuss details during onboarding.",
      pricePageLink: "/services/online-french-tutor-jobs",
      pricePageTitle: "Apply to Discuss Your Earning Potential",
    },

    tutorCallout: {
      title: "Looking for French Classes Instead?",
      description: "If you're a student looking to learn French online — not teach it — check out our student courses.",
      buttonText: "Find Student Courses",
      link: "/services/french-classes-chandigarh",
    },

    faq: [
      {
        question: "How do I become an online French tutor with Inquisitive Mind Academy?",
        answer:
          "Apply through our tutor application form, sharing your French proficiency level and teaching experience. We review applications and conduct a short evaluation before matching you with online students.",
      },
      {
        question: "Are there online French teacher jobs I can do from anywhere?",
        answer:
          "Yes, our online French teaching roles are open to tutors located anywhere in India or abroad — all classes are conducted live online.",
      },
      {
        question: "Are there French tutoring jobs for freelancers?",
        answer:
          "Yes, you can work with us as a freelance French tutor, choosing your own hours and taking on as many or as few students as fits your schedule.",
      },
      {
        question: "Are there online French tutor jobs for freshers?",
        answer:
          "Yes, strong spoken French and enthusiasm for teaching matter most. We welcome freshers alongside experienced educators, with guidance to get started.",
      },
      {
        question: "Can I teach French online to adults as well as kids?",
        answer:
          "Yes, we match tutors with both adult learners and younger students based on your preference and teaching style.",
      },
      {
        question: "Is there demand for French teachers right now?",
        answer:
          "Yes, demand for French tutors is growing steadily in India, driven largely by students preparing for DELF, TEF, and TCF exams for Canada PR and study-abroad goals.",
      },
    ],


    relatedServices: [
      "french-tutor-jobs-chandigarh",
      "online-tutor-jobs",
      "home-tutor-jobs-chandigarh",
    ],

    relatedBlogs: [
      "home-tutor-salary-in-chandigarh-how-much-can-you-earn",
      "french-classes-fees-in-chandigarh-cost-guide",
    ],

    finalCta: {
      title: "Apply as an Online French Tutor Today",
      description:
        "Share your details and preferred teaching hours — and join our growing network of online educators.",
      buttonText: "Apply as a Tutor Now",
      whatsappMsg: "Hi Inquisitive Mind Academy! I want to apply as an online French tutor. Please share the application process.",
    },

   seo: {
  title: "Online French Tutor Jobs | Inquisitive Mind Academy",
  description:
    "Online French tutor jobs — teach French remotely to students across India and worldwide. Freshers and experienced faculty welcome, flexible hours.",
  keywords: [
    "Online French tutor jobs",
    "French teacher jobs online",
    "Remote French tutor jobs",
    "French tutoring jobs near me",
    "Online French teacher jobs worldwide",
    "How to become a French tutor",
    "Freelance French teacher",
    "French jobs for freshers",
  ],
},
  },
    {
    slug: "home-tutor-jobs-chandigarh",
    category: "teacher",
    targetAudience: "For Home Tutors, Freshers & College Students",
    ctaType: "apply",
    title: "Home Tutor Jobs in Chandigarh | Inquisitive Mind Academy",
    subtitle: "Home Tuition Jobs for All Subjects — Get Matched With Students Near You",
    description:
      "Looking for home tutor jobs in Chandigarh? Apply with Inquisitive Mind Academy and get matched with students and parents looking for home or online tuition in Chandigarh, Mohali, and Panchkula. Set your own hours, choose your subjects and areas, and start teaching part-time, full-time, or on weekends. Freshers and college students are welcome.",
    coverImage: "/services/home-tutor-jobs-chandigarh/cover.webp",

    trustBadges: [
      "Home & Online Tuition Jobs",
      "Freshers & College Students Welcome",
      "Flexible Teaching Hours",
      "Students Matched For You",
    ],

    briefOverview: {
      summary:
        "Looking for home tutor jobs near you in Chandigarh? Inquisitive Mind Academy connects tutors with students and parents who are actively searching for home tuition and online classes across Chandigarh, Mohali, and Panchkula. Instead of posting ads or searching job boards every day, you share your subjects, class levels, and preferred areas once. When a student request matches your profile, we put you in touch. Teach home tuition, live online classes, or both, part-time, full-time, or only on weekends.",
      highlights: [
        "Home tuition jobs across Chandigarh, Mohali and Panchkula, plus online tuition from home",
        "Part-time home tutor jobs that fit around college, a job, or your own studies",
        "Choose your own subjects, class levels, areas, and timings",
        "Open to freshers, college students, homemakers, and experienced teachers",
      ],
    },

    quickInfo: {
      duration: "Flexible — Part-Time, Full-Time or Weekends",
      mode: "Home Tuition & Live Online",
      level: "Class 1–12, Spoken English, French & More",
      batchSize: "1-on-1 & Small Groups",
      certification: "No Certificate Required — Subject Knowledge Matters",
    },

    howItWorks: [
      {
        step: "01",
        title: "Apply as a Home Tutor",
        desc: "Share the subjects and class levels you can teach, your area in Chandigarh, Mohali or Panchkula, and whether you want home tuition, online, or both.",
      },
      {
        step: "02",
        title: "Quick Profile Check & Demo",
        desc: "We review your profile and hold a short conversation or demo so we can match you with the right student level and subject.",
      },
      {
        step: "03",
        title: "Get Matched With Students",
        desc: "When a student request fits your subject, area, and timing, we connect you so you can discuss the schedule and start with a trial class.",
      },
      {
        step: "04",
        title: "Teach and Earn",
        desc: "Teach at the agreed timings and get paid per session or per month, with a clear payout structure explained during onboarding.",
      },
    ],

    whatsCovered: [
      {
        title: "Home Tuition Across the Tricity",
        desc: "Teach students at their homes in Chandigarh sectors, Mohali phases, and Panchkula, close to where you live.",
      },
      {
        title: "Online Tuition From Home",
        desc: "Prefer not to travel? Take live online classes and teach students in Chandigarh, across India, and abroad.",
      },
      {
        title: "School Subjects, English & French",
        desc: "Maths, Science, English, Hindi, Punjabi, Computer, spoken English, and French, from primary classes to board-exam level.",
      },
      {
        title: "Part-Time & Weekend Slots",
        desc: "Take one or two students after college or work, or build a full-time tuition schedule over time.",
      },
    ],

    whyChooseUs: [
      {
        title: "Students Come to You",
        desc: "No need to put up posters, post in groups, or keep checking job boards. We match you with students searching for a tutor in your area.",
      },
      {
        title: "You Choose Your Hours and Areas",
        desc: "Pick the sectors you are comfortable travelling to, the days you are free, and the subjects you teach best.",
      },
      {
        title: "Freshers & College Students Welcome",
        desc: "Strong command of a subject and clear communication matter most. We guide first-time tutors through their first batch.",
      },
      {
        title: "Home or Online, Your Choice",
        desc: "Start with home tuition near you, add online classes later, or run both to fill your week.",
      },
    ],

    pricing: {
      planName: "Home Tutor Earnings",
      fee: "Paid Per Session / Per Month",
      originalFee: "",
      duration: "Based on Sessions Taught",
      includes: [
        "Home Tuition Session Payouts",
        "Online Class Session Payouts",
        "Group Batch Teaching Bonuses",
        "Exam-Prep & Specialist Subject Rates (French, Spoken English)",
      ],
      discountNote:
        "Earnings depend on subject, class level, mode (home or online), batch size and your experience. Rates and payout schedules are shared during onboarding.",
      pricePageLink: "/blogs/home-tutor-salary-in-chandigarh-how-much-can-you-earn",
      pricePageTitle: "Read the Home Tutor Salary Guide",
    },

    tutorCallout: {
      title: "Looking for a Tutor, Not a Tutor Job?",
      description:
        "Students and parents can request a home or online tutor for French, spoken English and more, with a free trial class.",
      buttonText: "Find a Tutor",
      link: "/services/home-tutor-chandigarh",
    },

    faq: [
      {
        question: "How do I get home tutor jobs in Chandigarh?",
        answer:
          "Apply through our tutor form with your subjects, class levels, and preferred areas. After a quick profile check, we notify you when a student request in your area matches your subject and timing.",
      },
      {
        question: "Can college students do home tuition jobs?",
        answer:
          "Yes. If you know your subject well and can explain it clearly, you can start as a part-time home tutor alongside your studies. Many tutors begin with one or two students and add more over time.",
      },
      {
        question: "Are there home tutor jobs for females in Chandigarh?",
        answer:
          "Yes. Home tutor jobs are open to women and men alike. You choose the areas and timings you are comfortable with, and online tuition is available if you prefer to teach from home.",
      },
      {
        question: "Do I need a B.Ed or a teaching degree to become a home tutor?",
        answer:
          "No degree is mandatory for private home tuition. Subject knowledge, communication, and results matter most. A relevant degree or certificate such as B.Ed or DELF/DALF for French can help you get higher-level students.",
      },
      {
        question: "What is the salary of a home tutor in Chandigarh?",
        answer:
          "It depends on the subject, class level, mode, and how many students you teach. Exact hourly or per-session rates are shared during onboarding. Our home tutor salary guide shows how to work out your monthly income.",
      },
      {
        question: "Are part-time home tutor jobs available?",
        answer:
          "Yes. You can take just a few hours a week, such as evenings or weekends, and increase your schedule whenever you want.",
      },
      {
        question: "Are there urgent home tutor vacancies in Chandigarh?",
        answer:
          "Student requests are added regularly across Chandigarh, Mohali, and Panchkula. Once your profile is approved, we notify you whenever a request matches your subject, area, and timing.",
      },
      {
        question: "Can I find online tutor jobs from home through you?",
        answer:
          "Yes. You can teach live online classes to students across India and abroad. Home tuition and online tuition can be combined in the same schedule.",
      },
    ],

    areasWeServe: [
      { city: "Chandigarh", center: "All Sectors", href: "/services/home-tutor-jobs-chandigarh" },
      { city: "Mohali", center: "Phase 3B2 to Phase 11, Sector 62–71", href: "/locations/home-tutor-jobs-mohali" },
      { city: "Online Teaching", center: "Teach From Home", href: "/services/online-tutor-jobs" },
      { city: "Apply Online", center: "Submit Tutor Application", href: "/become-a-tutor" },
    ],

    relatedServices: [
      "online-tutor-jobs",
      "french-tutor-jobs-chandigarh",
      "online-french-tutor-jobs",
    ],

    relatedBlogs: [
      "home-tutor-salary-in-chandigarh-how-much-can-you-earn",
    ],

    finalCta: {
      title: "Apply for Home Tutor Jobs in Chandigarh Today",
      description:
        "Share your subjects, areas, and timings, and we will match you with students looking for a tutor near you.",
      buttonText: "Apply as a Tutor Now",
      whatsappMsg:
        "Hi Inquisitive Mind Academy! I want to apply for home tutor jobs in Chandigarh. Please share the application process.",
    },

    seo: {
      title: "Home Tutor Jobs in Chandigarh | Inquisitive Mind Academy",
      description:
        "Home tutor jobs in Chandigarh for all subjects. Get matched with students near you, set your own hours, freshers welcome. Apply today.",
      keywords: [
        "home tutor jobs in Chandigarh",
        "home tuition jobs in Chandigarh",
        "tutor jobs in Chandigarh",
        "part time home tutor jobs",
        "home tutor jobs near me",
        "home tutor jobs for females",
        "urgent home tutor jobs in Chandigarh",
        "home tutor vacancy",
        "online tutor jobs in Chandigarh",
      ],
    },
  },
{
  slug: "online-tutor-jobs",
  category: "teacher",
  targetAudience: "For Online Tutors, Freshers, College Students & Homemakers",
  ctaType: "apply",
  title: "Online Tutor Jobs From Home — School Subjects, English & French",
  subtitle:
    "Teach Live Online on Your Own Schedule. Apply Once and We Match You With Students.",
  description:
    "Apply for online tutor jobs with Inquisitive Mind Academy. Teach school subjects, spoken English or French from home, set your own hours, and get matched with students in Chandigarh, across India and abroad. Freshers and college students welcome.",
  coverImage: "/services/online-tutor-jobs/cover.webp",

  trustBadges: [
    "100% Work From Home",
    "Part-Time or Full-Time",
    "Freshers & College Students Welcome",
    "Students Matched For You",
  ],

  briefOverview: {
    summary:
      "Most online tutoring jobs ask you to find your own students, build a profile and compete on price. With Inquisitive Mind Academy you apply once with your subjects, class levels and available hours, complete a short profile check and demo, and we connect you with students whose requests fit. All you need is a laptop or phone, a stable internet connection and a quiet corner at home. You can teach a couple of evening sessions around college or work, or build a fuller weekly schedule over time.",
    highlights: [
      "Live online teaching, so no commute and no travel between students",
      "Students from Chandigarh, across India and abroad, matched to your availability",
      "Teach school subjects, spoken English or French, 1-on-1 or small groups",
      "Open to freshers, college students, homemakers, career-break returners and experienced teachers",
    ],
  },

  quickInfo: {
    duration: "Flexible — Evenings, Weekends or Full-Time",
    mode: "100% Live Online",
    level: "Class 1–12, Spoken English, French (A1 to C2)",
    batchSize: "1-on-1 & Small Groups",
    certification: "No Degree Mandatory — Subject Knowledge Matters",
  },

  howItWorks: [
    {
      step: "01",
      title: "Apply With Your Subjects & Hours",
      desc: "Share the subjects and class levels you can teach, your experience, and the days and hours you can give each week.",
    },
    {
      step: "02",
      title: "Profile Check & Demo Class",
      desc: "We review your profile and hold a short demo so we can place you with the right level and subject.",
    },
    {
      step: "03",
      title: "Get Matched With Students",
      desc: "When a student request fits your subject and timing, we connect you and you agree a trial class.",
    },
    {
      step: "04",
      title: "Teach Live Online & Get Paid",
      desc: "Teach at the agreed slots from home. Your payout structure is explained during onboarding.",
    },
  ],

  whatsCovered: [
    {
      title: "School Subjects, Class 1 to 12",
      desc: "Maths, Science, English, Hindi, Punjabi and Computer, from primary classes to board-exam preparation.",
    },
    {
      title: "Spoken English",
      desc: "Conversation practice for school students, job seekers and working professionals.",
    },
    {
      title: "French, From Beginner to Exam Prep",
      desc: "Conversational French plus DELF, TEF and TCF preparation, with a dedicated French tutor route if you are certified.",
    },
    {
      title: "Evening, Weekend & Full-Time Slots",
      desc: "Take one or two evening sessions after college or work, or fill a full week once you have steady students.",
    },
  ],

  whyChooseUs: [
    {
      title: "Students Come to You",
      desc: "No need to build a profile, post ads or compete on price in crowded freelance marketplaces. We match you with students who already asked for a tutor.",
    },
    {
      title: "Teach From Home, Anywhere",
      desc: "You do not need to live in Chandigarh. Online roles are open to tutors across India and abroad, as long as you can cover the timings the students need.",
    },
    {
      title: "Start Small, Grow at Your Pace",
      desc: "Begin with one or two students and add more when you are comfortable, instead of committing to fixed shifts on day one.",
    },
    {
      title: "Real Subjects, Real Students",
      desc: "Requests come from parents and learners in your area of expertise, so you spend your time teaching rather than screening enquiries.",
    },
  ],

  pricing: {
    planName: "Online Tutor Earnings",
    fee: "Paid Per Session / Per Month",
    originalFee: "",
    duration: "Based on Sessions Taught",
    includes: [
      "Online 1-on-1 session payouts",
      "Small group batch payouts",
      "Specialist subject rates (French, Spoken English)",
      "Clear payout structure explained at onboarding",
    ],
    discountNote:
      "Rates depend on subject, class level, mode and experience, and are discussed during onboarding. Read our home tutor salary guide to estimate your monthly income.",
    pricePageLink: "/blogs/home-tutor-salary-in-chandigarh-how-much-can-you-earn",
    pricePageTitle: "Read the Tutor Salary Guide",
  },

  tutorCallout: {
    title: "Looking for a Tutor Instead?",
    description:
      "Parents and students can request a home or online tutor, with a trial class before committing.",
    buttonText: "Find a Tutor",
    link: "/services/home-tutor-chandigarh",
  },

  faq: [
    {
      question: "How do I get online tutor jobs from home?",
      answer:
        "Apply through our tutor form with your subjects, class levels and weekly availability. After a short profile check and demo class, we notify you when a student request matches, and you agree the schedule directly with the student or parent.",
    },
    {
      question: "Can freshers and college students do online tutoring jobs?",
      answer:
        "Yes. Strong command of a subject and clear explanations matter more than a long CV. Many tutors start with one or two evening students alongside college and grow from there.",
    },
    {
      question: "What do I need to start teaching online?",
      answer:
        "A laptop or smartphone, a reliable internet connection, a quiet place to teach and a way to write out solutions, such as a tablet, a digital whiteboard app or a camera pointed at paper.",
    },
    {
      question: "Which subjects can I teach online?",
      answer:
        "School subjects for Class 1 to 12 (Maths, Science, English, Hindi, Punjabi, Computer), spoken English and French. Tell us your strongest subjects in your application.",
    },
    {
      question: "How much can an online tutor earn?",
      answer:
        "Earnings depend on subject, class level, mode and how many students you teach. Exact rates are discussed at onboarding. Our salary guide explains how to calculate a monthly figure.",
    },
    {
      question: "Is online tutoring a full-time job or a side income?",
      answer:
        "It can be either. Most tutors start part-time with a few students, and those who build a specialist subject and a steady schedule can make it their main work. It takes consistent teaching and referrals, not a fixed salary.",
    },
    {
      question: "Do I need a degree to become an online tutor?",
      answer:
        "No degree is mandatory for private tutoring. A relevant qualification such as B.Ed for school subjects or DELF/DALF for French helps you win higher-level students.",
    },
    {
      question: "Do I need to live in Chandigarh to apply?",
      answer:
        "No. Online roles are open to tutors anywhere in India or abroad. Your availability just needs to match the timings of the students.",
    },
    {
      question: "Can I teach part-time in the evenings or on weekends?",
      answer:
        "Yes. Evening and weekend slots suit college students and working professionals, and you can add sessions whenever you want to teach more.",
    },
  ],

  areasWeServe: [
    { city: "Online (India & Abroad)", center: "Work From Anywhere", href: "/services/online-tutor-jobs" },
    { city: "Chandigarh", center: "Home & Online Tuition", href: "/services/home-tutor-jobs-chandigarh" },
    { city: "Mohali", center: "Phase 3B2 to Phase 11, Sector 62–71", href: "/locations/home-tutor-jobs-mohali" },
    { city: "French Online", center: "French Tutors Worldwide", href: "/services/online-french-tutor-jobs" },
  ],

  relatedServices: [
    "home-tutor-jobs-chandigarh",
    "online-french-tutor-jobs",
    "french-tutor-jobs-chandigarh",
  ],

  relatedBlogs: [
    "home-tutor-salary-in-chandigarh-how-much-can-you-earn",
  ],

  finalCta: {
    title: "Apply for Online Tutor Jobs Today",
    description:
      "Share your subjects and hours, and we will match you with students looking for a live online tutor.",
    buttonText: "Apply as an Online Tutor",
    whatsappMsg:
      "Hi Inquisitive Mind Academy! I want to apply for online tutor jobs. Please share the application process.",
  },

  seo: {
    title: "Online Tutor Jobs from Home | Inquisitive Mind Academy",
    // 54 characters
    description:
      "Online tutor jobs from home for school subjects, spoken English and French. Set your own hours, get matched with students, freshers welcome.",
    // 140 characters
    keywords: [
      "online tutor jobs",
      "online tutoring jobs from home",
      "online tuition jobs work from home",
      "online tutoring jobs for beginners",
      "online tutoring jobs for students",
      "part time online tutor jobs",
      "remote tutor jobs",
      "online tutor jobs India",
    ],
  },
}
];















