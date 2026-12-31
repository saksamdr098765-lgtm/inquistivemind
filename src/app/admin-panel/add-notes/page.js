import { Suspense } from "react";
import AddNoteForm from "./AddNoteForm";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";

export default function AddNotesPage() {
  return (
    <Suspense fallback={<PortalSkeleton type="profile" />}>
      <AddNoteForm />
    </Suspense>
  );
}
