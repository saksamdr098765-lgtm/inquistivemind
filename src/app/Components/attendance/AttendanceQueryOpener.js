"use client";

import { Suspense, useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useSessionAttendance } from "@/Hooks/useAttendance";

function AttendanceQueryOpenerInner({ onResolved }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const sessionId = searchParams.get("sessionId") || "";
  const handledRef = useRef("");

  const { data, isError, error } = useSessionAttendance(
    sessionId,
    Boolean(sessionId)
  );

  useEffect(() => {
    if (!sessionId) {
      handledRef.current = "";
      return;
    }
    if (handledRef.current === sessionId) return;

    if (isError) {
      handledRef.current = sessionId;
      toast.error(
        error?.response?.data?.message ||
          "Unable to open attendance for this session."
      );
      router.replace(pathname, { scroll: false });
      return;
    }

    if (data?.session) {
      handledRef.current = sessionId;
      if (data.session.status !== "completed") {
        toast.error("Attendance is only available for completed sessions.");
      } else {
        onResolved?.({
          session: data.session,
          attendance: data.attendance || null,
        });
      }
      router.replace(pathname, { scroll: false });
    }
  }, [sessionId, data, isError, error, onResolved, router, pathname]);

  return null;
}

export default function AttendanceQueryOpener({ onResolved }) {
  return (
    <Suspense fallback={null}>
      <AttendanceQueryOpenerInner onResolved={onResolved} />
    </Suspense>
  );
}
