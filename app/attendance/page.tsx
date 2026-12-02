"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import {
  useTaskFlow,
  type AttendanceStatus,
} from "@/components/TaskFlowProvider";

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDisplayDate(dateStr: string) {
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const date = new Date(year, month, day);
  if (Number.isNaN(date.getTime())) return dateStr;

  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

const emptySubscribe = () => () => {};

const attendanceStyles: Record<
  AttendanceStatus,
  {
    badge: string;
    dot: string;
    borderLeft: string;
    buttonActive: string;
  }
> = {
  Present: {
    badge:
      "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30",
    dot: "bg-emerald-500",
    borderLeft: "border-l-emerald-500",
    buttonActive:
      "ring-2 ring-emerald-400 ring-offset-2 ring-offset-[var(--surface)]",
  },
  Absent: {
    badge:
      "bg-rose-50 text-rose-700 ring-1 ring-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-500/30",
    dot: "bg-rose-500",
    borderLeft: "border-l-rose-500",
    buttonActive:
      "ring-2 ring-rose-400 ring-offset-2 ring-offset-[var(--surface)]",
  },
  Leave: {
    badge:
      "bg-amber-50 text-amber-700 ring-1 ring-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30",
    dot: "bg-amber-500",
    borderLeft: "border-l-amber-500",
    buttonActive:
      "ring-2 ring-amber-400 ring-offset-2 ring-offset-[var(--surface)]",
  },
};

export default function AttendancePage() {
  const {
    attendance,
    markAttendance,
    removeAttendance,
    isLoaded,
  } = useTaskFlow();

  const todayDate = useSyncExternalStore(
    emptySubscribe,
    getTodayDate,
    () => ""
  );
  const [customDate, setCustomDate] = useState<string | null>(null);
  const selectedDate = customDate ?? todayDate;

  const presentCount = attendance.filter((r) => r.status === "Present").length;
  const absentCount = attendance.filter((r) => r.status === "Absent").length;
  const leaveCount = attendance.filter((r) => r.status === "Leave").length;
  const totalCount = attendance.length;
  const attendanceRate =
    totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0;

  const sortedAttendance = attendance
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));

  const selectedRecord = attendance.find(
    (record) => record.date === selectedDate
  );

  function handleMarkAttendance(status: AttendanceStatus) {
    if (!selectedDate) {
      return;
    }

    markAttendance(selectedDate, status);
  }

  if (!isLoaded) {
    return (
      <div className="space-y-6">
        <div className="h-32 animate-pulse rounded-3xl border border-[var(--border)] bg-[var(--surface)]" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="h-28 animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Header Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
        <div className="brand-gradient pointer-events-none absolute inset-x-0 top-0 h-1.5" />

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs font-semibold text-[var(--brand-text)]">
              <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />
              Attendance Tracker
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--foreground)]">
              Attendance Management
            </h1>
            <p className="mt-1.5 text-sm text-[var(--muted)] sm:text-base">
              Log your daily presence, absences, and planned leave cleanly.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-3.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              Presence Rate
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                {attendanceRate}%
              </span>
              <span className="text-xs text-[var(--muted)]">
                ({totalCount} logs)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <AttendanceCard
          title="Present"
          subtitle="Days attended"
          count={presentCount}
          color="text-emerald-600 dark:text-emerald-400"
          iconBg="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300"
          barClass="bg-gradient-to-r from-emerald-500 to-teal-500"
          icon={
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          }
        />

        <AttendanceCard
          title="Absent"
          subtitle="Unplanned days off"
          count={absentCount}
          color="text-rose-600 dark:text-rose-400"
          iconBg="bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300"
          barClass="bg-gradient-to-r from-rose-500 to-pink-500"
          icon={
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="m15 9-6 6" />
              <path d="m9 9 6 6" />
            </svg>
          }
        />

        <AttendanceCard
          title="Leave"
          subtitle="Approved time off"
          count={leaveCount}
          color="text-amber-600 dark:text-amber-400"
          iconBg="bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300"
          barClass="bg-gradient-to-r from-amber-500 to-orange-500"
          icon={
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="18" height="18" x="3" y="4" rx="2" />
              <path d="M16 2v4" />
              <path d="M8 2v4" />
              <path d="M3 10h18" />
            </svg>
          }
        />
      </section>

      {/* Mark Attendance Card */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-[var(--foreground)]">
              Mark Attendance
            </h2>
            <p className="mt-0.5 text-xs text-[var(--muted)]">
              Select a date and choose your attendance status.
            </p>
          </div>

          {selectedRecord && (
            <div className="inline-flex items-center gap-2 text-xs text-[var(--muted)]">
              <span>Current status:</span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-semibold ${
                  attendanceStyles[selectedRecord.status].badge
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    attendanceStyles[selectedRecord.status].dot
                  }`}
                />
                {selectedRecord.status}
              </span>
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end">
          <div>
            <label
              htmlFor="attendance-date"
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
            >
              Select Date
            </label>
            <div className="flex items-center gap-2">
              <input
                id="attendance-date"
                type="date"
                value={selectedDate}
                onChange={(event) => setCustomDate(event.target.value)}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-colors focus:border-[var(--brand)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-ring)]"
              />
              <button
                type="button"
                onClick={() => setCustomDate(todayDate)}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-xs font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]"
              >
                Today
              </button>
            </div>
          </div>

          {/* Status Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => handleMarkAttendance("Present")}
              className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-500/25 transition-all hover:opacity-95 ${
                selectedRecord?.status === "Present"
                  ? attendanceStyles.Present.buttonActive
                  : ""
              }`}
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Present
            </button>

            <button
              type="button"
              onClick={() => handleMarkAttendance("Absent")}
              className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-rose-500/25 transition-all hover:opacity-95 ${
                selectedRecord?.status === "Absent"
                  ? attendanceStyles.Absent.buttonActive
                  : ""
              }`}
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
              Absent
            </button>

            <button
              type="button"
              onClick={() => handleMarkAttendance("Leave")}
              className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-amber-500/25 transition-all hover:opacity-95 ${
                selectedRecord?.status === "Leave"
                  ? attendanceStyles.Leave.buttonActive
                  : ""
              }`}
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              Leave
            </button>
          </div>
        </div>
      </section>

      {/* Attendance History */}
      <section className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-[var(--foreground)]">
              Attendance History
            </h2>
            <p className="mt-0.5 text-xs text-[var(--muted)]">
              Sorted from most recent to oldest.
            </p>
          </div>

          <span className="rounded-xl bg-[var(--surface-muted)] px-3 py-1 text-xs font-semibold text-[var(--foreground)]">
            {sortedAttendance.length} record(s)
          </span>
        </div>

        <div className="p-6">
          {sortedAttendance.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-elevated)] px-6 py-12 text-center">
              <p className="text-sm font-semibold text-[var(--foreground)]">
                No attendance records available
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Choose a date above and mark Present, Absent, or Leave to record
                your first entry.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedAttendance.map((record, index) => {
                const style = attendanceStyles[record.status];
                return (
                  <div
                    key={`${record.id ?? "rec"}-${record.date}-${record.status}-${index}`}
                    className={`flex flex-col gap-3 rounded-2xl border border-[var(--border)] border-l-4 ${style.borderLeft} bg-[var(--surface-elevated)]/55 p-4 transition-all hover:border-[var(--border-strong)] hover:bg-[var(--surface)] hover:shadow-xs sm:flex-row sm:items-center sm:justify-between`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${style.dot}`}
                      />
                      <div>
                        <p className="text-sm font-bold text-[var(--foreground)]">
                          {formatDisplayDate(record.date)}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--muted)]">
                          {record.date}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold ${style.badge}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
                        />
                        {record.status}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeAttendance(record.id)}
                        aria-label={`Remove attendance for ${record.date}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200/80 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25"
                      >
                        <svg
                          className="h-3.5 w-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M3 6h18" />
                          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                        </svg>
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function AttendanceCard({
  title,
  subtitle,
  count,
  color,
  iconBg,
  barClass,
  icon,
}: {
  title: string;
  subtitle: string;
  count: number;
  color: string;
  iconBg: string;
  barClass: string;
  icon: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className={`absolute inset-x-0 top-0 h-1 ${barClass}`} />

      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
            {title}
          </p>
          <p className={`mt-2 text-3xl font-bold tracking-tight ${color}`}>
            {count}
          </p>
          <p className="mt-1 text-xs text-[var(--muted)]">{subtitle}</p>
        </div>

        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconBg}`}
        >
          {icon}
        </span>
      </div>
    </div>
  );
}
