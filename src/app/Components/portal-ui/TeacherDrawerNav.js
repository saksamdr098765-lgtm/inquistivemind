"use client";

import {
  LayoutDashboard,
  Users,
  CalendarClock,
  ClipboardCheck,
  Video,
  BookOpen,
  GraduationCap,
  UserCircle,
  Settings,
} from "lucide-react";
import PortalShell from "./PortalShell";

const teacherNavGroups = [
  {
    label: "Overview",
    items: [
      { name: "Dashboard", href: "/teacher-profile/dashboard", icon: LayoutDashboard, exact: true },
    ],
  },
  {
    label: "Teaching",
    items: [
      { name: "My Batches", href: "/teacher-profile/batches", icon: Users },
      { name: "Sessions", href: "/teacher-profile/sessions", icon: CalendarClock },
      { name: "Attendance", href: "/teacher-profile/attendance", icon: ClipboardCheck },
      { name: "Live Classes", href: "/teacher-profile/classes", icon: Video },
      { name: "My Courses", href: "/teacher-profile/courses", icon: BookOpen },
      { name: "Students", href: "/teacher-profile/students", icon: GraduationCap },
    ],
  },
  {
    label: "Account",
    items: [
      { name: "My Profile", href: "/teacher-profile/profile", icon: UserCircle },
      { name: "Settings", href: "/teacher-profile/settings", icon: Settings },
    ],
  },
];

export default function TeacherDrawerNav({ children }) {
  return (
    <PortalShell
      roleLabel="Faculty"
      brandSubtitle="Teacher Hub"
      navGroups={teacherNavGroups}
      profileHref="/teacher-profile/profile"
      homeHref="/teacher-profile/dashboard"
      fallbackInitial="T"
      fallbackName="Instructor"
    >
      {children}
    </PortalShell>
  );
}
