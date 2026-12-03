"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function getTodayIsoDate(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getTodayFormattedDate(): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date());
}

export function useTodayDate() {
  const iso = useSyncExternalStore(emptySubscribe, getTodayIsoDate, () => "");
  const formatted = useSyncExternalStore(
    emptySubscribe,
    getTodayFormattedDate,
    () => ""
  );
  return { iso, formatted };
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "TF";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function TodayDateBadge({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { formatted } = useTodayDate();

  if (!formatted) {
    return null;
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--foreground)]">
      <svg
        className="h-3.5 w-3.5 text-[var(--brand-text)]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="18" height="18" x="3" y="4" rx="2" />
        <path d="M16 2v4" />
        <path d="M8 2v4" />
        <path d="M3 10h18" />
      </svg>
      {!compact && <span className="text-[var(--muted)]">Today:</span>}
      <span>{formatted}</span>
    </span>
  );
}
