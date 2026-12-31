"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  RotateCcw,
  Eye,
  EyeOff,
  UserPlus,
} from "lucide-react";

import { useAdminStudent } from "@/Hooks/useAdminStudents";
import useDebounce from "@/Hooks/useDebounce";
import capitalizeFirstLetter from "@/Utils/captilizeFirstLetter";
import { useAdminDeleteUser } from "@/app/mutations/AdminMutations";

import PortalPageHeader from "@/app/Components/portal-ui/PortalPageHeader";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalTable from "@/app/Components/portal-ui/PortalTable";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalPagination from "@/app/Components/portal-ui/PortalPagination";
import DeleteConfirmModal from "@/app/Components/portal-ui/DeleteConfirmModal";

export default function Students() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    status: "",
    approvalStatus: "",
    role: "",
  });

  const debouncedSearch = useDebounce(search, 500);
  const deleteUserMutation = useAdminDeleteUser();
  const { data, isLoading, isFetching } = useAdminStudent(
    page,
    debouncedSearch,
    filters.status,
    filters.approvalStatus,
    filters.role
  );

  const users = data?.users || [];
  const pagination = data?.pagination || {};

  const handleResetFilters = () => {
    setSearch("");
    setPage(1);
    setFilters({
      status: "",
      approvalStatus: "",
      role: "",
    });
  };

  const hasActiveFilters = Boolean(
    filters.status || filters.approvalStatus || filters.role || search
  );

  const [deletingUser, setDeletingUser] = useState(null);

  const confirmDeleteUser = () => {
    if (!deletingUser?._id) return;
    deleteUserMutation.mutate(deletingUser._id, {
      onSettled: () => setDeletingUser(null),
    });
  };

  const columns = [
    {
      header: "User",
      key: "fullName",
      headerClassName: "min-w-[220px]",
      render: (student) => (
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-yellow-200 bg-yellow-50 text-xs font-semibold text-yellow-900">
            {student.fullName?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <p
                className="truncate font-medium text-slate-900"
                title={student.fullName}
              >
                {student.fullName}
              </p>
              <span className="shrink-0 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                {capitalizeFirstLetter(student.role)}
              </span>
              {student.role === "teacher" && (
                <span
                  className={`inline-flex shrink-0 items-center gap-0.5 rounded border px-1.5 py-0.5 text-[10px] font-medium ${
                    student.isPublished
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-white text-slate-500"
                  }`}
                  title={
                    student.isPublished
                      ? "Published on public directory"
                      : "Unpublished / Private"
                  }
                >
                  {student.isPublished ? (
                    <Eye className="h-2.5 w-2.5" />
                  ) : (
                    <EyeOff className="h-2.5 w-2.5" />
                  )}
                  {student.isPublished ? "Public" : "Private"}
                </span>
              )}
            </div>
            <p className="mt-0.5 font-mono text-[11px] text-slate-400">
              #{student._id?.toString().slice(-6).toUpperCase()}
            </p>
          </div>
        </div>
      ),
    },
    {
      header: "Contact",
      key: "email",
      headerClassName: "min-w-[200px]",
      render: (student) => (
        <div className="min-w-0 text-xs">
          <p
            className="truncate max-w-[240px] font-medium text-slate-800"
            title={student.email}
          >
            {student.email}
          </p>
          <p className="mt-0.5 truncate text-[11px] text-slate-400 font-mono">
            {student.phone || "No phone"}
          </p>
        </div>
      ),
    },
    {
      header: "Approval",
      key: "approvalStatus",
      headerClassName: "whitespace-nowrap",
      cellClassName: "whitespace-nowrap",
      render: (student) => (
        <PortalBadge variant={student.approvalStatus} size="sm">
          {student.approvalStatus}
        </PortalBadge>
      ),
    },
    {
      header: "Status",
      key: "status",
      headerClassName: "whitespace-nowrap",
      cellClassName: "whitespace-nowrap",
      render: (student) => (
        <PortalBadge variant={student.status} size="sm">
          {student.status}
        </PortalBadge>
      ),
    },
    {
      header: "Actions",
      key: "actions",
      align: "right",
      headerClassName: "whitespace-nowrap text-right",
      cellClassName: "whitespace-nowrap text-right",
      render: (student) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/admin-panel/user/${student._id}`);
            }}
            aria-label={`Edit ${student.fullName}`}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
          >
            <Pencil className="h-3 w-3" />
            Edit
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setDeletingUser(student);
            }}
            aria-label={`Delete ${student.fullName}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
  ];

  const renderMobileCard = (student) => (
    <div className="space-y-3 min-w-0">
      <div className="flex items-start justify-between gap-2.5 min-w-0">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-yellow-200 bg-yellow-50 text-sm font-semibold text-yellow-900">
            {student.fullName?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <h4
                className="truncate text-sm font-semibold text-slate-900"
                title={student.fullName}
              >
                {student.fullName}
              </h4>
              <span className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                {capitalizeFirstLetter(student.role)}
              </span>
              {student.role === "teacher" && (
                <span
                  className={`inline-flex items-center gap-0.5 rounded border px-1.5 py-0.5 text-[10px] font-medium ${
                    student.isPublished
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-white text-slate-500"
                  }`}
                >
                  {student.isPublished ? "Public" : "Private"}
                </span>
              )}
            </div>
            <p className="mt-0.5 font-mono text-[11px] text-slate-400">
              #{student._id?.toString().slice(-6).toUpperCase()}
            </p>
          </div>
        </div>
        <PortalBadge variant={student.status} size="sm">
          {student.status}
        </PortalBadge>
      </div>

      <div className="space-y-1.5 rounded-lg border border-slate-100 bg-slate-50/70 p-2.5 text-xs min-w-0">
        <div className="flex items-start justify-between gap-2 min-w-0">
          <span className="shrink-0 text-slate-400">Email</span>
          <span className="min-w-0 break-all text-right font-medium text-slate-800">
            {student.email}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-slate-200/60 pt-1.5">
          <span className="shrink-0 text-slate-400">Phone</span>
          <span className="truncate font-mono text-slate-700">
            {student.phone || "No phone"}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-slate-200/60 pt-1.5">
          <span className="shrink-0 text-slate-400">Approval</span>
          <PortalBadge variant={student.approvalStatus} size="sm">
            {student.approvalStatus}
          </PortalBadge>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <PortalButton
          variant="outline"
          size="sm"
          icon={Pencil}
          className="flex-1"
          onClick={() => router.push(`/admin-panel/user/${student._id}`)}
        >
          Edit details
        </PortalButton>
        <button
          type="button"
          onClick={() => setDeletingUser(student)}
          aria-label={`Delete ${student.fullName}`}
          className="inline-flex h-[38px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-rose-600 transition-colors hover:border-rose-200 hover:bg-rose-50 cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      <PortalPageHeader
        title="Users & Students"
        description="Approve, update, and manage student and teacher accounts across the academy."
        breadcrumbs={[
          { label: "Dashboard", href: "/admin-panel/dashboard" },
          { label: "Users & Students" },
        ]}
        meta={
          typeof pagination.total === "number" ? (
            <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
              {pagination.total}
            </span>
          ) : null
        }
        actions={
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <PortalButton
              variant="outline"
              size="sm"
              icon={UserPlus}
              onClick={() => router.push("/admin-panel/add-teacher")}
              className="flex-1 sm:flex-none"
            >
              Add teacher
            </PortalButton>
            <PortalButton
              variant="primary"
              size="sm"
              icon={Plus}
              onClick={() => router.push("/admin-panel/add-student")}
              className="flex-1 sm:flex-none"
            >
              Add student
            </PortalButton>
          </div>
        }
      />

      {/* Filter toolbar */}
      <PortalCard padding="p-3.5 sm:p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <PortalInput
            icon={Search}
            placeholder="Search by name, email..."
            value={search}
            isLoading={isFetching && Boolean(search)}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
          />

          <PortalSelect
            aria-label="Filter by account status"
            value={filters.status}
            isLoading={isFetching}
            onChange={(e) => {
              setPage(1);
              setFilters((prev) => ({ ...prev, status: e.target.value }));
            }}
          >
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="blocked">Blocked</option>
          </PortalSelect>

          <PortalSelect
            aria-label="Filter by approval status"
            value={filters.approvalStatus}
            isLoading={isFetching}
            onChange={(e) => {
              setPage(1);
              setFilters((prev) => ({
                ...prev,
                approvalStatus: e.target.value,
              }));
            }}
          >
            <option value="">All approvals</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending approval</option>
            <option value="rejected">Rejected</option>
          </PortalSelect>

          <div className="flex items-center gap-2">
            <PortalSelect
              aria-label="Filter by role"
              value={filters.role}
              isLoading={isFetching}
              onChange={(e) => {
                setPage(1);
                setFilters((prev) => ({ ...prev, role: e.target.value }));
              }}
              containerClassName="flex-1"
            >
              <option value="">All roles</option>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </PortalSelect>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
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
        data={users}
        isLoading={isLoading}
        isFetching={isFetching}
        onRowClick={(student) => router.push(`/admin-panel/user/${student._id}`)}
        emptyTitle="No users found"
        emptyDescription="No student or teacher records match your current filters."
        renderMobileCard={renderMobileCard}
      />

      {users.length > 0 && (
        <PortalPagination
          page={pagination.page || page}
          totalPages={pagination.totalPages || 1}
          totalItems={pagination.total}
          itemLabel="users"
          hasPreviousPage={pagination.hasPreviousPage}
          hasNextPage={pagination.hasNextPage}
          onPageChange={setPage}
        />
      )}

      <DeleteConfirmModal
        isOpen={Boolean(deletingUser)}
        onClose={() => setDeletingUser(null)}
        onConfirm={confirmDeleteUser}
        title="Delete User Account"
        message={`Are you sure you want to delete "${deletingUser?.fullName || deletingUser?.name}" (${deletingUser?.email || "User"})? This will deactivate the account and remove it from active listings.`}
        confirmText="Delete User"
        isDeleting={deleteUserMutation.isPending}
      />
    </div>
  );
}
