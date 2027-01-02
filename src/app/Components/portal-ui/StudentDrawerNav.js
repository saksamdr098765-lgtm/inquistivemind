"use client";

import {
  LayoutDashboard,
  BookOpen,
  CalendarClock,
  ClipboardCheck,
  Video,
  Users,
  UserCircle,
  Settings,
} from "lucide-react";
import PortalShell from "./PortalShell";

const studentNavGroups = [
  {
    label: "Overview",
    items: [
      { name: "Dashboard", href: "/student-profile/dashboard", icon: LayoutDashboard, exact: true },
    ],
  },
  {
    label: "Learning",
    items: [
      { name: "My Courses", href: "/student-profile/courses", icon: BookOpen },
      { name: "My Batches", href: "/student-profile/batches", icon: Users },
      { name: "My Sessions", href: "/student-profile/sessions", icon: CalendarClock },
      { name: "My Attendance", href: "/student-profile/attendance", icon: ClipboardCheck },
      { name: "Live Classes", href: "/student-profile/classes", icon: Video },
    ],
  },
  {
    label: "Account",
    items: [
      { name: "My Profile", href: "/student-profile/profile", icon: UserCircle },
      { name: "Settings", href: "/student-profile/settings", icon: Settings },
    ],
  },
];

export default function StudentDrawerNav({ children }) {
  return (
    <PortalShell
      roleLabel="Student"
      brandSubtitle="Student Hub"
      navGroups={studentNavGroups}
      profileHref="/student-profile/profile"
      homeHref="/student-profile/dashboard"
      fallbackInitial="S"
      fallbackName="Student"
    >
      {children}
    </PortalShell>
  );
}
