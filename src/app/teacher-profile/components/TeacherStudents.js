"use client";

import { useState } from "react";
import { GraduationCap, Search } from "lucide-react";

import { useTeacherStudents } from "@/Hooks/useTeacherStudents";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalTable from "@/app/Components/portal-ui/PortalTable";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";

export default function TeacherStudents() {
  const [search, setSearch] = useState("");
  const { data: students, isLoading } = useTeacherStudents();

  if (isLoading) return <PortalSkeleton type="table" />;

  const safeStudents = students || [];
  const filteredStudents = safeStudents.filter((s) => {
    if (!search.trim()) return true;
    const term = search.toLowerCase();
    const nameMatch = (s.fullName || "").toLowerCase().includes(term);
    const batchMatch = (s.batches || []).some(
      (b) =>
        (b.name || "").toLowerCase().includes(term) ||
        (b.course || "").toLowerCase().includes(term)
    );
    return nameMatch || batchMatch;
  });

  const columns = [
    {
      header: "Student",
      key: "fullName",
      render: (student) => (
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-yellow-200 bg-yellow-50 text-xs font-semibold text-yellow-900">
            {(student.fullName || "S").charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate font-medium text-slate-900">
              {student.fullName || "Student"}
            </p>
            <p className="truncate text-[11px] text-slate-500">
              {student.email || "Enrolled student"}
            </p>
          </div>
        </div>
      ),
    },
    {
      header: "Enrolled batches",
      key: "batches",
      render: (student) => (
        <div className="flex flex-wrap gap-1.5">
          {(student.batches || []).map((b, idx) => (
            <span
              key={idx}
              className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-700"
            >
              {b.name}
              {b.course ? (
                <span className="text-slate-400"> • {b.course}</span>
              ) : null}
            </span>
          ))}
        </div>
      ),
    },
    {
      header: "Status",
      key: "status",
      align: "right",
      render: () => (
        <PortalBadge variant="active" size="sm">
          Active
        </PortalBadge>
      ),
    },
  ];

  const renderMobileCard = (student) => (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-yellow-200 bg-yellow-50 text-sm font-semibold text-yellow-900">
            {(student.fullName || "S").charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <h4 className="truncate text-sm font-semibold text-slate-900">
              {student.fullName || "Student"}
            </h4>
            <p className="truncate text-xs text-slate-500">
              {student.email || "Enrolled student"}
            </p>
          </div>
        </div>
        <PortalBadge variant="active" size="sm">
          Active
        </PortalBadge>
      </div>

      <div className="space-y-1.5 border-t border-slate-100 pt-2.5">
        <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
          Batches
        </p>
        {(student.batches || []).map((b, idx) => (
          <div
            key={idx}
            className="rounded-lg border border-slate-100 bg-slate-50/70 px-2.5 py-1.5 text-xs"
          >
            <p className="font-medium text-slate-800">{b.name}</p>
            {b.course && <p className="text-[11px] text-slate-500">{b.course}</p>}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      <PortalPageHeader
        title="My Students"
        description="Roster of students enrolled in your assigned batches."
        breadcrumbs={[
          { label: "Dashboard", href: "/teacher-profile/dashboard" },
          { label: "My Students" },
        ]}
        meta={
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
            {safeStudents.length}
          </span>
        }
      />

      {safeStudents.length > 0 && (
        <PortalCard padding="p-3.5 sm:p-4">
          <div className="max-w-md">
            <PortalInput
              icon={Search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by student name, batch, or course..."
            />
          </div>
        </PortalCard>
      )}

      {safeStudents.length === 0 ? (
        <PortalCard>
          <PortalEmptyState
            icon={GraduationCap}
            title="No students enrolled yet"
            description="Students assigned to your batches will appear in this roster."
          />
        </PortalCard>
      ) : (
        <PortalTable
          columns={columns}
          data={filteredStudents}
          keyExtractor={(item, idx) => item._id || item.id || idx}
          renderMobileCard={renderMobileCard}
          emptyTitle="No matching students"
          emptyDescription="Try searching with a different student name, batch, or course."
        />
      )}
    </div>
  );
}
