"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ClipboardList } from "lucide-react";
import { useAdminStudentRequirementById } from "@/Hooks/useAdminStudentRequirements";
import StudentRequirementDetailView from "../components/StudentRequirementDetailView";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";
import PortalButton from "@/app/Components/portal-ui/PortalButton";

export default function StudentRequirementDetailPage({ params }) {
  const router = useRouter();
  const unwrappedParams = use(params);
  const requirementId = unwrappedParams.id;

  const { data, isLoading, refetch } =
    useAdminStudentRequirementById(requirementId);

  const requirement = data?.requirement;

  return (
    <div className="mx-auto max-w-5xl space-y-4 sm:space-y-5 pb-10">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/admin-panel/student-requirements"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Student Requirements
        </Link>
      </div>

      {isLoading ? (
        <PortalSkeleton type="profile" />
      ) : !requirement ? (
        <PortalCard>
          <PortalEmptyState
            icon={ClipboardList}
            title="Requirement not found"
            description="The requested student requirement does not exist or has been removed."
            action={
              <Link href="/admin-panel/student-requirements">
                <PortalButton size="sm">Return to Requirements</PortalButton>
              </Link>
            }
          />
        </PortalCard>
      ) : (
        <PortalCard padding="p-4 sm:p-6">
          <StudentRequirementDetailView
            requirement={requirement}
            onRequirementUpdated={() => refetch()}
            onRequirementDeleted={() =>
              router.push("/admin-panel/student-requirements")
            }
            isModal={false}
          />
        </PortalCard>
      )}
    </div>
  );
}
