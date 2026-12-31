import { Suspense } from "react";
import BatchDetailsPage from "./BatchClient";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";

export default function page() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <PortalSkeleton type="card" />
          <PortalSkeleton type="table" />
        </div>
      }
    >
      <BatchDetailsPage />
    </Suspense>
  );
}
