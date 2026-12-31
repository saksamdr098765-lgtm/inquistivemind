"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Eye, EyeOff, Trash2, ChevronRight, RotateCcw } from "lucide-react";
import useDebounce from "@/Hooks/useDebounce";
import { useAdminTutorApplications } from "@/Hooks/useAdminTutorApplications";
import { useAdminDeleteTutorApplicationMutation } from "@/app/mutations/AdminMutations";
import TutorApplicationDetailView from "./components/TutorApplicationDetailView";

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
  { label: "Pending review", value: "pending" },
  { label: "Under review", value: "under_review" },
  { label: "Info requested", value: "info_requested" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
];

export default function TutorApplicationsPage() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [subject, setSubject] = useState("");

  const debouncedSearch = useDebounce(search, 400);

  const { data, isLoading, isFetching, refetch } = useAdminTutorApplications(
    page,
    debouncedSearch,
    status,
    subject
  );

  const applications = data?.applications || [];
  const pagination = data?.pagination || {};

  const [selectedApp, setSelectedApp] = useState(null);
  const [deletingApp, setDeletingApp] = useState(null);

  const deleteMutation = useAdminDeleteTutorApplicationMutation(() => {
    setDeletingApp(null);
    if (selectedApp?._id === deletingApp?._id) {
      setSelectedApp(null);
    }
    refetch();
  });

  const confirmDelete = () => {
    if (deletingApp?._id) {
      deleteMutation.mutate(deletingApp._id);
    }
  };

  const handleOpenReview = (app) => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      router.push(`/admin-panel/tutor-applications/${app._id}`);
    } else {
      setSelectedApp(app);
    }
  };

  const hasFilters = Boolean(search || status || subject);

  const resetFilters = () => {
    setSearch("");
    setStatus("");
    setSubject("");
    setPage(1);
  };

  const columns = [
    {
      header: "Applicant",
      key: "fullName",
      headerClassName: "min-w-[210px]",
      render: (app) => (
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-yellow-200 bg-yellow-50 text-xs font-semibold text-yellow-900">
            {app.fullName?.charAt(0)?.toUpperCase() || "T"}
          </div>
          <div className="min-w-0">
            <p className="truncate font-medium text-slate-900" title={app.fullName}>
              {app.fullName}
            </p>
            <p className="truncate text-[11px] text-slate-500">
              {app.city ? `${app.city} • ` : ""}
              {new Date(app.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      ),
    },
    {
      header: "Contact",
      key: "contact",
      headerClassName: "min-w-[190px]",
      render: (app) => (
        <div className="min-w-0 text-xs">
          <a
            href={`mailto:${app.email}`}
            onClick={(e) => e.stopPropagation()}
            className="block truncate font-medium text-slate-700 hover:text-yellow-700"
            title={app.email}
          >
            {app.email}
          </a>
          <p className="mt-0.5 text-[11px] text-slate-400 font-mono">
            {app.phone || "No phone"}
          </p>
        </div>
      ),
    },
    {
      header: "Subject",
      key: "subject",
      render: (app) => (
        <div className="space-y-0.5">
          <span className="inline-block rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-800">
            {app.subject || "—"}
          </span>
          <p className="truncate text-[11px] text-slate-500 max-w-[150px]">
            {app.studentLevel || "All levels"}
          </p>
        </div>
      ),
    },
    {
      header: "Mode",
      key: "mode",
      headerClassName: "whitespace-nowrap",
      render: (app) => (
        <div className="text-xs">
          <p className="font-medium text-slate-700 whitespace-nowrap">{app.mode || "Online"}</p>
          <p className="truncate text-[11px] text-slate-400 max-w-[130px]">
            {app.experience || "Not specified"}
          </p>
        </div>
      ),
    },
    {
      header: "Status",
      key: "status",
      headerClassName: "whitespace-nowrap",
      render: (app) => (
        <PortalBadge variant={app.status} size="sm">
          {app.status}
        </PortalBadge>
      ),
    },
    {
      header: "Directory",
      key: "isPublished",
      headerClassName: "whitespace-nowrap",
      render: (app) => {
        const isPub = app.teacher?.isPublished;
        return (
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${
              isPub
                ? "border-emerald-200/80 bg-emerald-50 text-emerald-700"
                : "border-slate-200 bg-slate-50 text-slate-500"
            }`}
          >
            {isPub ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
            {isPub ? "Published" : "Private"}
          </span>
        );
      },
    },
    {
      header: "Actions",
      key: "actions",
      align: "right",
      headerClassName: "whitespace-nowrap text-right",
      cellClassName: "whitespace-nowrap text-right",
      render: (app) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleOpenReview(app);
            }}
            className="inline-flex h-8 items-center rounded-lg border border-yellow-500/40 bg-yellow-400 px-3 text-xs font-semibold text-slate-950 transition-colors hover:bg-yellow-300 cursor-pointer"
          >
            Review
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setDeletingApp(app);
            }}
            aria-label={`Delete application for ${app.fullName}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
  ];

  const renderMobileCard = (app) => (
    <div
      onClick={() => router.push(`/admin-panel/tutor-applications/${app._id}`)}
      className="space-y-3 cursor-pointer"
    >
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-yellow-200 bg-yellow-50 text-sm font-semibold text-yellow-900">
            {app.fullName?.charAt(0)?.toUpperCase() || "T"}
          </div>
          <div className="min-w-0">
            <h4 className="truncate text-sm font-semibold text-slate-900">
              {app.fullName}
            </h4>
            <p className="truncate text-xs text-slate-500">
              {app.city ? `${app.city} • ` : ""}
              {new Date(app.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        <PortalBadge variant={app.status} size="sm">
          {app.status}
        </PortalBadge>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {app.subject && (
          <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-medium text-slate-700">
            {app.subject}
          </span>
        )}
        <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-slate-600">
          {app.mode || "Online"}
        </span>
        {app.experience && (
          <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-slate-600">
            {app.experience}
          </span>
        )}
        {app.teacher?.isPublished ? (
          <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700">
            <Eye className="h-3 w-3" /> Published
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-slate-500">
            <EyeOff className="h-3 w-3" /> Private
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs">
        <div className="min-w-0">
          <p className="truncate text-slate-600">{app.email}</p>
          <p className="text-[11px] text-slate-400 font-mono">{app.phone || "No phone"}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setDeletingApp(app);
            }}
            aria-label={`Delete application for ${app.fullName}`}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
          <span className="inline-flex h-9 items-center gap-1 rounded-lg border border-yellow-500/40 bg-yellow-400 px-3 text-xs font-semibold text-slate-950">
            Review <ChevronRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      <PortalPageHeader
        title="Tutor Applications"
        description="Review incoming teacher applications, approve verified educators, and control directory visibility."
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Tutor Applications" },
        ]}
        meta={
          typeof pagination.total === "number" ? (
            <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
              {pagination.total}
            </span>
          ) : null
        }
      />

      {/* Filter toolbar */}
      <PortalCard padding="p-3.5 sm:p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <PortalInput
            icon={Search}
            placeholder="Search name, email, city..."
            value={search}
            isLoading={isFetching && Boolean(search)}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            containerClassName="sm:col-span-2"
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
        data={applications}
        isLoading={isLoading}
        isFetching={isFetching}
        onRowClick={handleOpenReview}
        renderMobileCard={renderMobileCard}
        selectedRowId={selectedApp?._id}
        emptyTitle="No tutor applications found"
        emptyDescription="No tutor applications match your current filters."
      />

      {applications.length > 0 && (
        <PortalPagination
          page={pagination.page || page}
          totalPages={pagination.totalPages || 1}
          totalItems={pagination.total}
          itemLabel="applications"
          hasPreviousPage={pagination.hasPreviousPage}
          hasNextPage={pagination.hasNextPage}
          onPageChange={setPage}
        />
      )}

      {selectedApp && (
        <Modal
          isOpen={Boolean(selectedApp)}
          onClose={() => setSelectedApp(null)}
          size="2xl"
          title={selectedApp.fullName}
          subtitle={`Submitted ${new Date(selectedApp.createdAt).toLocaleDateString()} • Ref ${selectedApp._id.slice(-6).toUpperCase()}`}
        >
          <TutorApplicationDetailView
            key={selectedApp._id}
            application={selectedApp}
            onApplicationUpdated={(updated) => setSelectedApp(updated)}
            onApplicationDeleted={() => {
              setSelectedApp(null);
              refetch();
            }}
            isModal={true}
          />
        </Modal>
      )}

      <DeleteConfirmModal
        isOpen={Boolean(deletingApp)}
        onClose={() => setDeletingApp(null)}
        onConfirm={confirmDelete}
        title="Delete Tutor Application"
        message={`Are you sure you want to delete the tutor application for "${deletingApp?.fullName}"? This will archive the application from the active review list.`}
        confirmText="Delete Application"
        isDeleting={deleteMutation.isPending}
      />
    </div>
  );
}
