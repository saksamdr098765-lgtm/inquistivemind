/**
 * ==============================================================================
 * INQUISITIVE MIND ACADEMY — HOMEPAGE CONTENT & DATA ("CURIOSITY CONNECTS")
 * ==============================================================================
 * All copy adheres strictly to the design rules:
 * - Headlines: MAXIMUM 6 WORDS.
 * - Captions: MAXIMUM 1 LINE.
 * - Visual-first architecture with living mind map connection nodes.
 * ==============================================================================
 */

export const HOME_CONTENT = {
  /* -------------------------------------------------------------------------- */
  /* 1. HERO: "CURIOSITY CONNECTS" LIVING MIND MAP                              */
  /* -------------------------------------------------------------------------- */
  hero: {
    student: {
      eyebrow: "CURIOSITY CONNECTS",
      headline: "Curiosity Connects You With Tutors.", // 5 words
      subheadline: "Pick what you want to learn — get matched with a tutor for your syllabus and schedule.", // 1 line
      primaryCta: {
        text: "Find Your Tutor",
        href: "/find-tutor",
        label: "Hero CTA - Find Tutor",
      },
      secondaryCta: {
        text: "Book Trial Class",
        href: "/book-free-trial",
        label: "Hero Secondary - Free Trial",
      },
      trustBadges: [
        "Trial Class First",
        "Profile-Checked Tutors",
        "Tutor Rematch Support",
      ],
      heroImage: "/classroom1.jpg",
    },
    tutor: {
      eyebrow: "TEACH WITH FREEDOM",
      headline: "Teach On Your Own Terms.", // 5 words
      subheadline: "Connect with student enquiries and teach live online or Tricity home tuition.", // 1 line
      primaryCta: {
        text: "Become a Tutor",
        href: "/become-a-tutor",
        label: "Hero CTA - Become Tutor",
      },
      secondaryCta: {
        text: "Teacher Portal",
        href: "/login",
        label: "Hero Secondary - Portal",
      },
      trustBadges: [
        "Clear Onboarding Terms",
        "Online & Tricity Home Roles",
        "Full Schedule Freedom",
      ],
      heroImage: "/classroom.jpg",
    },
    // Illustrative Question Nodes (Students) connecting to Sample Subject Tracks
    mindMapPairs: [
      {
        id: "pair-french",
        subject: "French Language",
        flag: "🇫🇷",
        question: "Learn French for School, DELF & Canada PR?",
        studentName: "Aarav",
        studentGoal: "DELF / TEF / TCF Prep",
        tutor: {
          name: "French Faculty Track",
          role: "Online & Chandigarh Tricity",
          credentials: "A1–C2 • DELF / TEF / TCF",
          rate: "Live 1-on-1 / Small Group",
          characterId: "character-french",
          badge: "French Coaching",
          matchLabel: "Sample Match",
          link: "/find-tutor?subject=french",
        },
      },
      {
        id: "pair-math",
        subject: "Mathematics",
        flag: "📐",
        question: "Build Clarity for Class 6–12 Maths & Boards?",
        studentName: "Diya",
        studentGoal: "CBSE / ICSE / State Boards",
        tutor: {
          name: "Maths Tutor Track",
          role: "Online & Chandigarh Tricity",
          credentials: "Class 6–12 • Concept & Boards",
          rate: "Live 1-on-1",
          characterId: "character-math",
          badge: "Maths Tuition",
          matchLabel: "Sample Match",
          link: "/find-tutor?subject=math",
        },
      },
      {
        id: "pair-english",
        subject: "Spoken English",
        flag: "🗣️",
        question: "Speak English with Natural Fluency?",
        studentName: "Kabir",
        studentGoal: "Fluency & Communication",
        tutor: {
          name: "English Coach Track",
          role: "Online & Chandigarh Tricity",
          credentials: "Speaking & IELTS Practice",
          rate: "Live 1-on-1 / Small Group",
          characterId: "character-english",
          badge: "Spoken English",
          matchLabel: "Sample Match",
          link: "/find-tutor?subject=english",
        },
      },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* 2. VALUE PILLARS & TRUST HIGHLIGHTS                                       */
  /* -------------------------------------------------------------------------- */
  trustStats: [
    {
      value: "1-on-1",
      suffix: "",
      label: "Dedicated Focus",
      detail: "Live Interactive Classes",
    },
    {
      value: "Screened",
      suffix: "",
      label: "Profile-Checked Tutors",
      detail: "Reviewed with a teaching demo",
    },
    {
      value: "Trial",
      suffix: "",
      label: "Trial Class First",
      detail: "Judge the fit before paying",
    },
    {
      value: "Multi-Board",
      suffix: "",
      label: "School & Exam Prep",
      detail: "DELF, TEF, TCF, CBSE, ICSE",
    },
  ],

  /* -------------------------------------------------------------------------- */
  /* 3. HOW IT WORKS: 3-STEP CONNECTION                                        */
  /* -------------------------------------------------------------------------- */
  howItWorks: {
    studentTrack: {
      eyebrow: "HOW IT WORKS",
      title: "Three Steps to Start Learning.", // 5 words
      subtitle: "Share your syllabus, get matched with a tutor, and begin with a trial class.", // 1 line
      steps: [
        {
          number: "01",
          badge: "QUESTION",
          title: "Share Your Goal",
          description: "Choose your subject, class or exam level, and preferred timings.",
          icon: "FaRegCompass",
          nodeType: "question",
        },
        {
          number: "02",
          badge: "CONNECTION",
          title: "Get Matched With a Tutor",
          description: "We match you with a tutor aligned to your board, level, and schedule.",
          icon: "FaSearchPlus",
          nodeType: "line",
        },
        {
          number: "03",
          badge: "GROWTH",
          title: "Start With a Trial Class",
          description: "Try a session on a topic you need help with before starting weekly lessons.",
          icon: "FaChartLine",
          nodeType: "guide",
        },
      ],
      ctaText: "Start Your Match",
      ctaHref: "/find-tutor",
    },
    tutorTrack: {
      eyebrow: "FOR EDUCATORS",
      title: "Share Knowledge. Teach Flexibly.", // 4 words
      subtitle: "Focus on teaching while we connect you with student enquiries.", // 1 line
      steps: [
        {
          number: "01",
          badge: "PROFILE",
          title: "Create Educator Profile",
          description: "Submit your qualifications, teaching subjects, and available hours online.",
          icon: "FaUserEdit",
          nodeType: "question",
        },
        {
          number: "02",
          badge: "SCREENING",
          title: "Profile & Demo Screening",
          description: "Our team reviews your background and holds a short teaching demo before matching.",
          icon: "FaUserCheck",
          nodeType: "line",
        },
        {
          number: "03",
          badge: "TEACHING",
          title: "Teach on Your Schedule",
          description: "Receive student matches with payout rates and schedule terms shared during onboarding.",
          icon: "FaCoins",
          nodeType: "guide",
        },
      ],
      ctaText: "Apply as Tutor",
      ctaHref: "/become-a-tutor",
    },
  },

  /* -------------------------------------------------------------------------- */
  /* 4. BENTO FEATURES: "WHY CURIOSITY THRIVES"                                 */
  /* -------------------------------------------------------------------------- */
  bentoFeatures: {
    eyebrow: "PLATFORM PILLARS",
    title: "Built for Clear, Personal Learning.", // 5 words
    subtitle: "Connecting students across India online and across the Tricity at home.", // 1 line
    cards: [
      {
        id: "smart-matching",
        title: "Subject & Schedule Matching",
        subtitle: "Matches class, school board or exam track, pace, and preferred timings.",
        icon: "FaMagic",
        tag: "Matching Engine",
        span: "col-span-1 lg:col-span-2",
        accent: "from-amber-500/15 via-yellow-500/10 to-transparent",
      },
      {
        id: "verified-tutors",
        title: "Profile & Demo Screening",
        subtitle: "Includes a profile review, subject alignment check, and a teaching demo.",
        icon: "FaShieldAlt",
        tag: "Tutor Screening",
        span: "col-span-1",
        accent: "from-blue-500/15 via-sky-500/10 to-transparent",
      },
      {
        id: "flexible-format",
        title: "Online & Doorstep Modes",
        subtitle: "Live interactive online classes across India or home tutors in Tricity.",
        icon: "FaChalkboardTeacher",
        tag: "Flexible Formats",
        span: "col-span-1",
        accent: "from-emerald-500/15 via-teal-500/10 to-transparent",
      },
      {
        id: "milestone-tracking",
        title: "Structured Topic Practice",
        subtitle: "Diagnostic checks, practice exercises, and regular revision towards exams.",
        icon: "FaChartBar",
        tag: "Progress Tracking",
        span: "col-span-1 lg:col-span-2",
        accent: "from-purple-500/15 via-indigo-500/10 to-transparent",
      },
      {
        id: "curriculum-coverage",
        title: "DELF, CBSE & Global Syllabi",
        subtitle: "Covers French (A1–C2, TEF, TCF), Spoken English, IELTS, and Class 1–12.",
        icon: "FaGraduationCap",
        tag: "Core Syllabi",
        span: "col-span-1",
        accent: "from-rose-500/15 via-amber-500/10 to-transparent",
      },
      {
        id: "concierge-support",
        title: "Tutor Rematch Support",
        subtitle: "Not the right fit after your trial? Request a rematch with our coordination team.",
        icon: "FaHeadset",
        tag: "Rematch Support",
        span: "col-span-1 lg:col-span-2",
        accent: "from-yellow-500/20 via-amber-400/10 to-transparent",
      },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* 5. DUAL CTA SPLIT                                                         */
  /* -------------------------------------------------------------------------- */
  dualCta: {
    student: {
      badge: "START LEARNING",
      title: "Looking for the Right Tutor?", // 5 words
      subtitle: "Matched to your class, board, and preferred timings.", // 1 line
      points: [
        "Start with a trial class before enrolling",
        "Personalized pace, schedule & learning mode",
        "Request a tutor rematch if the fit isn't right",
      ],
      buttonText: "Find Your Tutor",
      buttonHref: "/find-tutor",
      bgImage: "/classroom1.jpg",
    },
    tutor: {
      badge: "JOIN AS GUIDE",
      title: "Passionate About Teaching Online?", // 4 words
      subtitle: "Teach live online or Tricity home tuition on your own hours.", // 1 line
      points: [
        "Receive student enquiries matched to your subjects",
        "Clear payout terms shared during onboarding",
        "Complete schedule autonomy",
      ],
      buttonText: "Become a Tutor",
      buttonHref: "/become-a-tutor",
      bgImage: "/classroom.jpg",
    },
  },

  /* -------------------------------------------------------------------------- */
  /* 7. VIDEO TESTIMONIALS                                                     */
  /* -------------------------------------------------------------------------- */
  testimonials: {
    eyebrow: "STUDENT EXPERIENCES",
    title: "Student Video Feedback",
    subtitle: "Press play on any video to listen directly to students sharing their class experience.",
    videoStories: [
      {
        id: "vid-1",
        name: "Mansi",
        course: "French Classes",
        videoTitle: "Mansi — French Classes",
        caption:
          "Mansi shares her experience learning French grammar and pronunciation with Sakshi ma'am.",
        video: "/students/anjali.mp4",
        poster: "/classroom1.jpg",
        captionsUrl: "/captions/mansi.vtt",
        transcript:
          "Mansi talks about learning French with Sakshi ma'am at Inquisitive Mind Academy, highlighting grammar concepts, pronunciation practice, personalized exercises, and doubt clearing.",
      },
      {
        id: "vid-2",
        name: "Ishika",
        course: "Beginner French",
        videoTitle: "Ishika — Beginner French",
        caption:
          "Ishika speaks about starting beginner French lessons with flexible timings tailored to her level.",
        video: "/students/rahul.mp4",
        poster: "/classroom1.jpg",
        captionsUrl: "/captions/ishika.vtt",
        transcript:
          "Ishika opens with a French greeting ('Bonjour à tous, j'espère que vous allez bien') and speaks about learning beginner French with Sakshi ma'am, noting French-to-French teaching and flexible timings.",
      },
      {
        id: "vid-3",
        name: "Ishita",
        course: "French & TEF / TCF Preparation",
        videoTitle: "Ishita — French & TEF / TCF Preparation",
        caption:
          "Ishita reviews her interactive French classes and recommends them for French and TEF/TCF learners.",
        video: "/students/sofia.mp4",
        poster: "/classroom1.jpg",
        captionsUrl: "/captions/ishita.vtt",
        transcript:
          "Ishita shares her feedback on learning French with Sakshi ma'am, focusing on clear explanations, interactive sessions, building a foundation, and recommending the classes for TEF and TCF aspirants.",
      },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* 8. FAQS                                                                    */
  /* -------------------------------------------------------------------------- */
  faqs: {
    eyebrow: "COMMON QUESTIONS",
    title: "Frequently Asked Questions.", // 3 words
    subtitle: "Clear answers about tutor matching, formats, and onboarding.", // 1 line
    categories: [
      { id: "all", label: "All Questions" },
      { id: "students", label: "For Students" },
      { id: "tutors", label: "For Tutors" },
    ],
    items: [
      {
        id: "faq-1",
        category: "students",
        question: "How does the tutor matching process work?",
        answer:
          "Submit your subject, class or exam level, and schedule preferences. Our coordination team reviews your request and matches you with a suitable tutor, followed by a trial class before you decide.",
      },
      {
        id: "faq-2",
        category: "students",
        question: "What if the matched tutor is not the right fit?",
        answer:
          "Let our coordination team know if the teaching style does not suit you, and we will help arrange a tutor rematch.",
      },
      {
        id: "faq-3",
        category: "students",
        question: "Are classes online or at home?",
        answer:
          "Both options are supported: live interactive online classes across India, or doorstep home tutoring in Chandigarh, Mohali, Panchkula, and nearby Tricity areas.",
      },
      {
        id: "faq-4",
        category: "tutors",
        question: "How do I apply to become a tutor?",
        answer:
          "Submit the online application form with your subjects, qualifications, and availability. Our academic team reviews your profile and conducts a short teaching demo before onboarding.",
      },
      {
        id: "faq-5",
        category: "tutors",
        question: "When and how do tutors receive payouts?",
        answer:
          "Payout structure, per-session or batch rates, and payment schedules are explained clearly during tutor onboarding based on completed teaching sessions.",
      },
    ],
  },

  /* -------------------------------------------------------------------------- */
  /* 9. FINAL CTA                                                               */
  /* -------------------------------------------------------------------------- */
  finalCta: {
    eyebrow: "START TODAY",
    title: "Where Curiosity Meets Its Guide.", // 5 words
    subtitle: "Personalized 1-on-1 tutoring across Maths, Spoken English, and French.", // 1 line
    studentButton: {
      text: "Find Your Tutor",
      href: "/find-tutor",
    },
    tutorButton: {
      text: "Join as Tutor",
      href: "/become-a-tutor",
    },
    guaranteeTags: [
      "Trial Class First",
      "No Upfront Lock-in",
      "Tutor Rematch Support",
    ],
  },
};

export default HOME_CONTENT;
