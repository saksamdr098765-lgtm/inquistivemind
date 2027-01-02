"use client";

import { useEffect, useState } from "react";
import { formatSessionTime } from "./formatSessionDate";

/**
 * Lightweight 30s ticker so countdowns and Join/Start buttons transition automatically
 * without reloading the page.
 */
export function useNowTick(intervalMs = 30000) {
  const [nowMs, setNowMs] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return nowMs;
}

export function formatCountdown(diffMs) {
  const totalSec = Math.max(Math.ceil(diffMs / 1000), 0);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${mins}m`;
  if (mins > 0) return `${mins}m`;
  return "<1m";
}

/**
 * Computes live joinAccess status synchronized against the backend policy
 * (uses session.joinAccess.joinWindowMinutesBefore/joinGraceMinutesAfterEnd).
 * Security enforcement ALWAYS happens on the backend; this drives accurate UI states.
 */
export function computeLiveJoinAccess(session, nowMs = Date.now(), role = "student") {
  const serverAccess = session?.joinAccess || {};
  const beforeMin = Number.isInteger(serverAccess.joinWindowMinutesBefore)
    ? serverAccess.joinWindowMinutesBefore
    : 15;
  const afterMin = Number.isInteger(serverAccess.joinGraceMinutesAfterEnd)
    ? serverAccess.joinGraceMinutesAfterEnd
    : 15;
  const status = session?.status || "scheduled";
  const isHostRole = role === "admin" || role === "teacher";

  if (status === "cancelled") {
    return { state: "cancelled", canJoin: false, canHost: false, label: "Cancelled", opensAt: null, closesAt: null };
  }
  if (status === "completed") {
    return { state: "completed", canJoin: false, canHost: false, label: "Completed", opensAt: null, closesAt: null };
  }

  const startMs = session?.startAt ? new Date(session.startAt).getTime() : NaN;
  const endMs = session?.endAt
    ? new Date(session.endAt).getTime()
    : Number.isFinite(startMs)
      ? startMs + (Number(session?.durationMinutes) || 60) * 60000
      : NaN;

  if (!Number.isFinite(startMs) || !Number.isFinite(endMs)) {
    return { state: "upcoming_locked", canJoin: false, canHost: false, label: "Schedule pending", opensAt: null, closesAt: null };
  }

  const opensMs = startMs - beforeMin * 60000;
  const closesMs = endMs + afterMin * 60000;
  const opensTimeStr = formatSessionTime(opensMs, session.timezone || "Asia/Kolkata");

  if (nowMs < opensMs) {
    return {
      state: "upcoming_locked",
      canJoin: false,
      canHost: false,
      opensAt: opensMs,
      closesAt: closesMs,
      beforeMin,
      label: `Opens in ${formatCountdown(opensMs - nowMs)} · ${opensTimeStr}`,
    };
  }

  if (nowMs < startMs) {
    return {
      state: "join_window",
      canJoin: true,
      canHost: isHostRole,
      opensAt: opensMs,
      closesAt: closesMs,
      beforeMin,
      label: `Starts in ${formatCountdown(startMs - nowMs)}`,
    };
  }

  if (nowMs <= endMs) {
    return {
      state: "live",
      canJoin: true,
      canHost: isHostRole,
      opensAt: opensMs,
      closesAt: closesMs,
      beforeMin,
      label: "Live now",
    };
  }

  if (nowMs <= closesMs) {
    return {
      state: "grace",
      canJoin: true,
      canHost: isHostRole,
      opensAt: opensMs,
      closesAt: closesMs,
      beforeMin,
      label: `Closing in ${formatCountdown(closesMs - nowMs)}`,
    };
  }

  return {
    state: "ended",
    canJoin: false,
    canHost: false,
    opensAt: opensMs,
    closesAt: closesMs,
    beforeMin,
    label: "Joining closed",
  };
}
