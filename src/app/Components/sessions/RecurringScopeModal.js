"use client";

import Modal from "@/app/Components/ui/Modals";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import { CalendarDays, Repeat } from "lucide-react";

export default function RecurringScopeModal({
  isOpen,
  onClose,
  mode = "edit",
  sessionTitle = "",
  onChooseSingle,
  onChooseFuture,
}) {
  const isCancel = mode === "cancel";
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      title={isCancel ? "Cancel recurring session" : "Edit recurring session"}
      subtitle={sessionTitle}
      actions={
        <PortalButton variant="secondary" size="sm" onClick={onClose}>
          Close
        </PortalButton>
      }
    >
      <div className="space-y-3 p-4 sm:p-6">
        <p className="text-xs text-slate-600">
          This session belongs to a recurring series. Choose which sessions to{" "}
          {isCancel ? "cancel" : "update"}:
        </p>

        <button
          type="button"
          onClick={onChooseSingle}
          className="flex w-full items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-left transition-colors hover:border-yellow-400 hover:bg-yellow-50/40 cursor-pointer"
        >
          <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-slate-600" />
          <div>
            <p className="text-sm font-semibold text-slate-900">This session only</p>
            <p className="mt-0.5 text-xs text-slate-500">
              Other sessions in the series remain unchanged.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={onChooseFuture}
          className="flex w-full items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-left transition-colors hover:border-yellow-400 hover:bg-yellow-50/40 cursor-pointer"
        >
          <Repeat className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700" />
          <div>
            <p className="text-sm font-semibold text-slate-900">
              This and future sessions
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Updates the recurring series from this date onward while preserving completed
              history.
            </p>
          </div>
        </button>
      </div>
    </Modal>
  );
}
