"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Handshake,
  ChevronRight,
  Trash2,
  RotateCcw,
  BookOpen,
  Globe,
  Target,
} from "lucide-react";
import useDebounce from "@/Hooks/useDebounce";
import { useAdminStudentRequirements } from "@/Hooks/useAdminStudentRequirements";
import { useAdminDeleteStudentRequirementMutation } from "@/app/mutations/AdminMutations";
import StudentRequirementDetailView from "./components/StudentRequirementDetailView";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalTable from "@/app/Components/portal-ui/PortalTable";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalPagination from "@/app/Components/portal-ui/PortalPagination";
import DeleteConfirmModal from "@/app/Components/portal-ui/DeleteConfirmModal";
import Modal from "@/app/Components/ui/Modals";

const statusFilterOptions = [
  { label: "All statuses", value: "" },
  { label: "Open enquiries", value: "open" },
  { label: "Matched", value: "matched" },
  { label: "Contacted", value: "contacted" },
  { label: "Converted / Enrolled", value: "converted" },
  { label: "Closed", value: "closed" },
  { label: "Cancelled", value: "cancelled" },
];

export default function StudentRequirementsPage() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [subject, setSubject] = useState("");
  const [mode, setMode] = useState("");

  const debouncedSearch = useDebounce(search, 400);

  const { data, isLoading, isFetching, refetch } = useAdminStudentRequirements(
    page,
    debouncedSearch,
    status,
    subject,
    mode
  );

  const requirements = data?.requirements || [];
  const pagination = data?.pagination || {};

  const [selectedReq, setSelectedReq] = useState(null);
  const [deletingReq, setDeletingReq] = useState(null);

  const deleteReqMutation = useAdminDeleteStudentRequirementMutation(() => {
    setDeletingReq(null);
    if (selectedReq?._id === deletingReq?._id) {
      setSelectedReq(null);
    }
    refetch();
  });

  const confirmDeleteReq = () => {
    if (deletingReq?._id) {
      deleteReqMutation.mutate(deletingReq._id);
    }
  };

  const handleOpenDetail = (req) => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      router.push(`/admin-panel/student-requirements/${req._id}`);
    } else {
      setSelectedReq(req);
    }
  };

  const hasFilters = Boolean(search || status || subject || mode);

  const resetFilters = () => {
    setSearch("");
    setStatus("");
    setSubject("");
    setMode("");
    setPage(1);
  };

  const columns = [
    {
      header: "Reference",
      key: "referenceCode",
      headerClassName: "whitespace-nowrap",
      cellClassName: "whitespace-nowrap",
      render: (req) => (
        <div>
          <span className="inline-block rounded-md border border-yellow-200 bg-yellow-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-yellow-900">
            {req.referenceCode}
          </span>
          <p className="mt-1 text-[11px] text-slate-400 tabular-nums">
            {new Date(req.createdAt).toLocaleDateString()}
          </p>
        </div>
      ),
    },
    {
      header: "Student",
      key: "name",
      headerClassName: "min-w-[200px]",
      render: (req) => (
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
            {req.name?.charAt(0)?.toUpperCase() || "S"}
          </div>
          <div className="min-w-0">
            <p className="truncate font-medium text-slate-900" title={req.name}>
              {req.name}
            </p>
            <p className="truncate text-[11px] text-slate-500">
              {req.city ? `${req.city} • ` : ""}
              {req.user ? "Registered" : "Guest lead"}
            </p>
          </div>
        </div>
      ),
    },
    {
      header: "Subject & Level",
      key: "subject",
      headerClassName: "min-w-[160px]",
      render: (req) => (
        <div className="space-y-0.5 min-w-0">
          <span
            className="inline-block max-w-full truncate rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-800"
            title={req.subject}
          >
            {req.subject}
          </span>
          <p className="truncate text-[11px] text-slate-500" title={req.level}>
            {req.level || "Any level"}
          </p>
        </div>
      ),
    },
    {
      header: "Mode",
      key: "mode",
      headerClassName: "whitespace-nowrap",
      cellClassName: "whitespace-nowrap",
      render: (req) => (
        <span className="text-xs font-medium text-slate-700">
          {req.mode || "Flexible"}
        </span>
      ),
    },
    {
      header: "Status",
      key: "status",
      headerClassName: "whitespace-nowrap",
      cellClassName: "whitespace-nowrap",
      render: (req) => (
        <PortalBadge variant={req.status} size="sm">
          {req.status}
        </PortalBadge>
      ),
    },
    {
      header: "Actions",
      key: "actions",
      align: "right",
      headerClassName: "whitespace-nowrap text-right",
      cellClassName: "whitespace-nowrap text-right",
      render: (req) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleOpenDetail(req);
            }}
            className="inline-flex h-8 items-center rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
          >
            Details
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/admin-panel/matching?reqId=${req._id}`);
            }}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-yellow-500/40 bg-yellow-400 px-3 text-xs font-semibold text-slate-950 transition-colors hover:bg-yellow-300 cursor-pointer"
          >
            <Handshake className="h-3.5 w-3.5" />
            Match
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setDeletingReq(req);
            }}
            aria-label={`Delete requirement ${req.referenceCode}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
  ];

  const renderMobileCard = (req) => (
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700">
            {req.name?.charAt(0)?.toUpperCase() || "S"}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <h4 className="truncate text-sm font-semibold text-slate-900">
                {req.name}
              </h4>
              <span className="rounded border border-yellow-200 bg-yellow-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-yellow-900">
                {req.referenceCode}
              </span>
            </div>
            <p className="mt-0.5 truncate text-xs text-slate-500">
              {req.city ? `${req.city} • ` : ""}
              {new Date(req.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="shrink-0">
          <PortalBadge variant={req.status} size="sm">
            {req.status}
          </PortalBadge>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-medium text-slate-700">
          <BookOpen className="h-3 w-3 text-slate-400" />
          {req.subject}
        </span>
        <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-slate-600">
          <Globe className="h-3 w-3 text-slate-400" />
          {req.mode || "Flexible"}
        </span>
        {req.level && (
          <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-slate-600">
            <Target className="h-3 w-3 text-slate-400" />
            {req.level}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs">
        <span className="truncate text-slate-500">{req.email || req.phone || "No contact"}</span>
        <span
          className={`shrink-0 rounded-md border px-1.5 py-0.5 text-[10px] font-medium ${
            req.user
              ? "border-sky-200 bg-sky-50 text-sky-700"
              : "border-slate-200 bg-slate-50 text-slate-600"
          }`}
        >
          {req.user ? "Registered" : "Guest lead"}
        </span>
      </div>

      <div className="flex items-center gap-2 pt-0.5">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            router.push(`/admin-panel/matching?reqId=${req._id}`);
          }}
          className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-yellow-500/40 bg-yellow-400 px-3 text-xs font-semibold text-slate-950 transition-colors hover:bg-yellow-300 cursor-pointer"
        >
          <Handshake className="h-3.5 w-3.5" />
          Match tutors
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            router.push(`/admin-panel/student-requirements/${req._id}`);
          }}
          className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
        >
          Details
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setDeletingReq(req);
          }}
          aria-label={`Delete requirement ${req.referenceCode}`}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      <PortalPageHeader
        title="Student Requirements"
        description="Review incoming learning enquiries, track follow-up status, and match students with approved tutors."
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Student Requirements" },
        ]}
        meta={
          typeof pagination.total === "number" ? (
            <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
              {pagination.total}
            </span>
          ) : null
        }
      />

      {/* Filters */}
      <PortalCard padding="p-3.5 sm:p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <PortalInput
            icon={Search}
            placeholder="Search ref, name, email, subject..."
            value={search}
            isLoading={isFetching && Boolean(search)}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />

          <PortalSelect
            aria-label="Filter by status"
            value={status}
            isLoading={isFetching}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
          >
            {statusFilterOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </PortalSelect>

          <PortalSelect
            aria-label="Filter by teaching mode"
            value={mode}
            isLoading={isFetching}
            onChange={(e) => {
              setMode(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All modes</option>
            <option value="Online">Online</option>
            <option value="Offline">Offline / Home tutor</option>
            <option value="Flexible">Flexible</option>
          </PortalSelect>

          <div className="flex items-center gap-2">
            <PortalInput
              placeholder="Filter subject (e.g. French)"
              value={subject}
              isLoading={isFetching && Boolean(subject)}
              onChange={(e) => {
                setSubject(e.target.value);
                setPage(1);
              }}
              containerClassName="flex-1"
            />
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                title="Reset filters"
                aria-label="Reset filters"
                className="flex h-[42px] sm:h-[38px] w-[42px] sm:w-[38px] shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </PortalCard>

      <PortalTable
        columns={columns}
        data={requirements}
        isLoading={isLoading}
        isFetching={isFetching}
        onRowClick={handleOpenDetail}
        renderMobileCard={renderMobileCard}
        selectedRowId={selectedReq?._id}
        emptyTitle="No student requirements found"
        emptyDescription="No student learning enquiries match your current filters."
      />

      {requirements.length > 0 && (
        <PortalPagination
          page={pagination.page || page}
          totalPages={pagination.totalPages || 1}
          totalItems={pagination.total}
          itemLabel="requirements"
          hasPreviousPage={pagination.hasPreviousPage}
          hasNextPage={pagination.hasNextPage}
          onPageChange={setPage}
        />
      )}

      {selectedReq && (
        <Modal
          isOpen={Boolean(selectedReq)}
          onClose={() => setSelectedReq(null)}
          size="xl"
          title={`Requirement ${selectedReq.referenceCode}`}
          subtitle={`Submitted ${new Date(selectedReq.createdAt).toLocaleDateString()} • Student enquiry`}
        >
          <StudentRequirementDetailView
            key={selectedReq._id}
            requirement={selectedReq}
            onRequirementUpdated={(updated) => setSelectedReq(updated)}
            onRequirementDeleted={() => {
              setSelectedReq(null);
              refetch();
            }}
            isModal={true}
          />
        </Modal>
      )}

      <DeleteConfirmModal
        isOpen={Boolean(deletingReq)}
        onClose={() => setDeletingReq(null)}
        onConfirm={confirmDeleteReq}
        title="Delete Student Requirement"
        message={`Are you sure you want to delete student requirement "${deletingReq?.referenceCode}" (${deletingReq?.name})? This will archive the requirement and remove it from active matching.`}
        confirmText="Delete Requirement"
        isDeleting={deleteReqMutation.isPending}
      />
    </div>
  );
}
