"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, UserCheck } from "lucide-react";
import { useAdminTutorApplicationById } from "@/Hooks/useAdminTutorApplications";
import TutorApplicationDetailView from "../components/TutorApplicationDetailView";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";

export default function TutorApplicationDetailPage({ params }) {
  const router = useRouter();
  const unwrappedParams = use(params);
  const applicationId = unwrappedParams.id;

  const { data: application, isLoading, refetch } =
    useAdminTutorApplicationById(applicationId);

  return (
    <div className="space-y-5 max-w-6xl mx-auto">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/admin-panel/tutor-applications"
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to applications</span>
        </Link>
      </div>

      {isLoading ? (
        <PortalSkeleton type="profile" />
      ) : !application ? (
        <PortalEmptyState
          icon={UserCheck}
          title="Application not found"
          description="The requested tutor application does not exist or has been removed."
          actionText="Return to applications"
          onAction={() => router.push("/admin-panel/tutor-applications")}
        />
      ) : (
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <TutorApplicationDetailView
            application={application}
            onApplicationUpdated={() => refetch()}
            onApplicationDeleted={() => router.push("/admin-panel/tutor-applications")}
            isModal={false}
          />
        </div>
      )}
    </div>
  );
}
