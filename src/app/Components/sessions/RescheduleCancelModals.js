"use client";

import { useState } from "react";
import { CalendarClock, XCircle } from "lucide-react";
import { toast } from "sonner";
import Modal from "@/app/Components/ui/Modals";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalSelect from "@/app/Components/portal-ui/PortalSelect";
import PortalTextArea from "@/app/Components/portal-ui/PortalTextArea";
import {
  SESSION_TIMEZONES,
  toDatetimeLocalInTz,
  zonedLocalToUtcIso,
} from "@/Utils/formatSessionDate";

function RescheduleFormBody({ session, onConfirm }) {
  const initialTz = session?.timezone || "Asia/Kolkata";
  const [timezone, setTimezone] = useState(initialTz);
  const [startLocal, setStartLocal] = useState(() =>
    toDatetimeLocalInTz(session?.startAt, initialTz)
  );
  const [durationMinutes, setDurationMinutes] = useState(session?.durationMinutes || 60);
  const [reason, setReason] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const startAtIso = zonedLocalToUtcIso(startLocal, timezone);
    if (!startAtIso) {
      toast.error("Please choose a valid date and time.");
      return;
    }
    const durationNum = Number(durationMinutes);
    if (!Number.isInteger(durationNum) || durationNum < 15 || durationNum > 480) {
      toast.error("Duration must be between 15 and 480 minutes.");
      return;
    }
    onConfirm({
      startAt: startAtIso,
      durationMinutes: durationNum,
      timezone,
      reason: reason.trim(),
    });
  };

  return (
    <form
      id="reschedule-session-form"
      onSubmit={handleSubmit}
      className="space-y-4 p-4 sm:p-6"
    >
      <PortalInput
        label="New Date & Time"
        type="datetime-local"
        required
        value={startLocal}
        onChange={(e) => setStartLocal(e.target.value)}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <PortalInput
          label="Duration (minutes)"
          type="number"
          min={15}
          max={480}
          step={5}
          required
          value={durationMinutes}
          onChange={(e) => setDurationMinutes(e.target.value)}
        />
        <PortalSelect
          label="Timezone"
          value={timezone}
          onChange={(e) => setTimezone(e.target.value)}
          options={SESSION_TIMEZONES}
        />
      </div>
      <PortalTextArea
        label="Reason (optional)"
        rows={3}
        placeholder="e.g. Requested by student / faculty conflict"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />
    </form>
  );
}

export function RescheduleSessionModal({
  isOpen,
  onClose,
  session,
  onConfirm,
  isSubmitting = false,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Reschedule Session"
      subtitle={session?.title}
      actions={
        <div className="flex items-center justify-end gap-2">
          <PortalButton variant="secondary" size="sm" onClick={onClose}>
            Close
          </PortalButton>
          <PortalButton
            type="submit"
            form="reschedule-session-form"
            variant="primary"
            size="sm"
            icon={CalendarClock}
            isLoading={isSubmitting}
          >
            Confirm Reschedule
          </PortalButton>
        </div>
      }
    >
      {isOpen && session && (
        <RescheduleFormBody key={session._id} session={session} onConfirm={onConfirm} />
      )}
    </Modal>
  );
}

function CancelFormBody({ onConfirm, isFutureScope = false }) {
  const [reason, setReason] = useState("");
  return (
    <form
      id="cancel-session-form"
      onSubmit={(e) => {
        e.preventDefault();
        onConfirm(reason.trim());
      }}
      className="space-y-4 p-4 sm:p-6"
    >
      <p className="text-sm text-slate-600">
        {isFutureScope ? (
          <>
            This and all <strong>future scheduled sessions</strong> in this recurring series will
            be marked as <strong>cancelled</strong> and their Zoom meetings will be queued for
            cancellation. Completed sessions remain untouched.
          </>
        ) : (
          <>
            This session will be marked as <strong>cancelled</strong> and the meeting link will be
            hidden from students. The record remains in history.
          </>
        )}
      </p>
      <PortalTextArea
        label="Cancellation Reason (optional)"
        rows={3}
        placeholder="e.g. Public holiday / teacher unavailable"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />
    </form>
  );
}

export function CancelSessionModal({
  isOpen,
  onClose,
  session,
  scope = "single",
  onConfirm,
  isSubmitting = false,
}) {
  const isFutureScope = scope === "future";
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      title={isFutureScope ? "Cancel This & Future Sessions" : "Cancel Session"}
      subtitle={session?.title}
      actions={
        <div className="flex items-center justify-end gap-2">
          <PortalButton variant="secondary" size="sm" onClick={onClose}>
            Keep Session
          </PortalButton>
          <PortalButton
            type="submit"
            form="cancel-session-form"
            variant="danger"
            size="sm"
            icon={XCircle}
            isLoading={isSubmitting}
          >
            {isFutureScope ? "Cancel Series Forward" : "Confirm Cancel"}
          </PortalButton>
        </div>
      }
    >
      {isOpen && session && (
        <CancelFormBody
          key={`${session._id}-${scope}`}
          onConfirm={onConfirm}
          isFutureScope={isFutureScope}
        />
      )}
    </Modal>
  );
}
