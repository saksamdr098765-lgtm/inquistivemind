"use client";

import {
  LayoutDashboard,
  ClipboardList,
  UserCheck,
  Handshake,
  Users,
  CalendarClock,
  ClipboardCheck,
  BookOpen,
  UserCircle,
  Settings,
} from "lucide-react";
import PortalShell from "./PortalShell";

const adminNavGroups = [
  {
    label: "Overview",
    items: [
      { name: "Dashboard", href: "/admin-panel/dashboard", icon: LayoutDashboard, exact: true },
    ],
  },
  {
    label: "Admissions & Matching",
    items: [
      { name: "Tutor Applications", href: "/admin-panel/tutor-applications", icon: UserCheck },
      { name: "Student Requirements", href: "/admin-panel/student-requirements", icon: ClipboardList },
      { name: "Tutor Matching", href: "/admin-panel/matching", icon: Handshake },
    ],
  },
  {
    label: "Academy",
    items: [
      {
        name: "Users & Students",
        href: "/admin-panel/student",
        icon: Users,
        matchPrefixes: ["/admin-panel/user", "/admin-panel/add-student", "/admin-panel/add-teacher"],
      },
      {
        name: "Classes & Sessions",
        href: "/admin-panel/sessions",
        icon: CalendarClock,
      },
      {
        name: "Attendance",
        href: "/admin-panel/attendance",
        icon: ClipboardCheck,
      },
      {
        name: "Courses & Batches",
        href: "/admin-panel/courses",
        icon: BookOpen,
        matchPrefixes: [
          "/admin-panel/add-course",
          "/admin-panel/batches",
          "/admin-panel/add-batch",
          "/admin-panel/add-notes",
          "/admin-panel/add-classLink",
          "/admin-panel/add-announcement",
        ],
      },
    ],
  },
  {
    label: "Account",
    items: [
      { name: "Profile", href: "/admin-panel/profile", icon: UserCircle },
      { name: "Settings", href: "/admin-panel/settings", icon: Settings },
    ],
  },
];

export default function AdminDrawerNav({ children }) {
  return (
    <PortalShell
      roleLabel="Admin"
      brandSubtitle="Admin Console"
      navGroups={adminNavGroups}
      profileHref="/admin-panel/profile"
      homeHref="/admin-panel/dashboard"
      fallbackInitial="A"
      fallbackName="Administrator"
    >
      {children}
    </PortalShell>
  );
}
