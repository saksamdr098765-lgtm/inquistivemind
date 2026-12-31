"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import EditBatchPage from "./EditBatchPage";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";
import PortalEmptyState from "@/app/Components/portal-ui/PortalEmptyState";
import PortalCard from "@/app/Components/portal-ui/PortalCard";
import { Layers } from "lucide-react";

function EditBatchContent() {
  const searchParams = useSearchParams();
  const batchId = searchParams.get("batchId");

  if (!batchId) {
    return (
      <PortalCard>
        <PortalEmptyState
          icon={Layers}
          title="No batch selected"
          description="Open a batch from the Courses section to edit its schedule and assignments."
        />
      </PortalCard>
    );
  }

  return <EditBatchPage batchId={batchId} />;
}

export default function page() {
  return (
    <Suspense fallback={<PortalSkeleton type="profile" />}>
      <EditBatchContent />
    </Suspense>
  );
}
