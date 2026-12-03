"use client";

import { useState } from "react";
import {
  useTaskFlow,
  type AttendanceStatus,
} from "@/components/TaskFlowProvider";
import TodayDateBadge, { useTodayDate } from "@/components/TodayDateBadge";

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

const attendanceStyles: Record<
  AttendanceStatus,
  {
    badge: string;
    dot: string;
    rowBg: string;
    buttonActive: string;
  }
> = {
  Present: {
    badge:
      "bg-emerald-100/80 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
    dot: "bg-emerald-600 dark:bg-emerald-400",
    rowBg:
      "border-emerald-200/80 bg-emerald-50/45 hover:border-emerald-300 dark:border-emerald-500/20 dark:bg-emerald-500/5 dark:hover:border-emerald-500/35",
    buttonActive:
      "ring-2 ring-emerald-500 ring-offset-2 ring-offset-[var(--surface)]",
  },
  Absent: {
    badge:
      "bg-rose-100/80 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300",
    dot: "bg-rose-600 dark:bg-rose-400",
    rowBg:
      "border-rose-200/80 bg-rose-50/45 hover:border-rose-300 dark:border-rose-500/20 dark:bg-rose-500/5 dark:hover:border-rose-500/35",
    buttonActive:
      "ring-2 ring-rose-500 ring-offset-2 ring-offset-[var(--surface)]",
  },
  Leave: {
    badge:
      "bg-amber-100/80 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300",
    dot: "bg-amber-500 dark:bg-amber-400",
    rowBg:
      "border-amber-200/80 bg-amber-50/45 hover:border-amber-300 dark:border-amber-500/20 dark:bg-amber-500/5 dark:hover:border-amber-500/35",
    buttonActive:
      "ring-2 ring-amber-500 ring-offset-2 ring-offset-[var(--surface)]",
  },
};

export default function AttendancePage() {
  const {
    attendance,
    markAttendance,
    removeAttendance,
    isLoaded,
  } = useTaskFlow();

  const { iso: todayDate } = useTodayDate();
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
        <div className="h-28 animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--surface)]" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="h-24 animate-pulse rounded-xl border border-[var(--border)] bg-[var(--surface)]"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Page Header */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-text)]">
              Attendance
            </p>
            <TodayDateBadge />
          </div>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
            Attendance Management
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Track your daily attendance and leave history.
          </p>
        </div>

        <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-4 py-3 dark:border-emerald-500/25 dark:bg-emerald-500/10">
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
            Presence Rate
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {attendanceRate}%
            </span>
            <span className="text-xs text-[var(--muted)]">
              ({totalCount} logs)
            </span>
          </div>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <AttendanceCard
          title="Present"
          subtitle="Days attended"
          count={presentCount}
          color="text-emerald-600 dark:text-emerald-400"
          dotClass="bg-emerald-600 dark:bg-emerald-400"
          cardClass="border-emerald-200/80 bg-emerald-50/70 dark:border-emerald-500/25 dark:bg-emerald-500/10"
        />

        <AttendanceCard
          title="Absent"
          subtitle="Days missed"
          count={absentCount}
          color="text-rose-600 dark:text-rose-400"
          dotClass="bg-rose-600 dark:bg-rose-400"
          cardClass="border-rose-200/80 bg-rose-50/70 dark:border-rose-500/25 dark:bg-rose-500/10"
        />

        <AttendanceCard
          title="Leave"
          subtitle="Approved leave"
          count={leaveCount}
          color="text-amber-600 dark:text-amber-400"
          dotClass="bg-amber-500 dark:bg-amber-400"
          cardClass="border-amber-200/80 bg-amber-50/70 dark:border-amber-500/25 dark:bg-amber-500/10"
        />
      </section>

      {/* Mark Attendance */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs sm:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-[var(--foreground)]">
              Mark Attendance
            </h2>
            <p className="mt-0.5 text-xs text-[var(--muted)]">
              Choose a date and set your status.
            </p>
          </div>

          {selectedRecord && (
            <div className="inline-flex items-center gap-2 text-xs text-[var(--muted)]">
              <span>Current status:</span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium ${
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
          <div className="w-full sm:w-auto">
            <label
              htmlFor="attendance-date"
              className="mb-1.5 block text-xs font-medium text-[var(--muted)]"
            >
              Select Date
            </label>
            <div className="flex items-center gap-2">
              <input
                id="attendance-date"
                type="date"
                value={selectedDate}
                onChange={(event) => setCustomDate(event.target.value)}
                className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--foreground)] focus:border-[var(--brand)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-ring)] sm:flex-initial"
              />
              <button
                type="button"
                onClick={() => setCustomDate(todayDate)}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]"
              >
                Today
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-2.5">
            <button
              type="button"
              onClick={() => handleMarkAttendance("Present")}
              className={`rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700 sm:px-4 ${
                selectedRecord?.status === "Present"
                  ? attendanceStyles.Present.buttonActive
                  : ""
              }`}
            >
              Present
            </button>

            <button
              type="button"
              onClick={() => handleMarkAttendance("Absent")}
              className={`rounded-lg bg-rose-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-rose-700 sm:px-4 ${
                selectedRecord?.status === "Absent"
                  ? attendanceStyles.Absent.buttonActive
                  : ""
              }`}
            >
              Absent
            </button>

            <button
              type="button"
              onClick={() => handleMarkAttendance("Leave")}
              className={`rounded-lg bg-amber-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-amber-700 sm:px-4 ${
                selectedRecord?.status === "Leave"
                  ? attendanceStyles.Leave.buttonActive
                  : ""
              }`}
            >
              Leave
            </button>
          </div>
        </div>
      </section>

      {/* Attendance History */}
      <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xs">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <h2 className="text-base font-semibold text-[var(--foreground)]">
              Attendance History
            </h2>
            <p className="mt-0.5 text-xs text-[var(--muted)]">
              Sorted from most recent to oldest.
            </p>
          </div>

          <span className="rounded-lg bg-[var(--surface-muted)] px-2.5 py-1 text-xs font-medium text-[var(--foreground)]">
            {sortedAttendance.length} record(s)
          </span>
        </div>

        <div className="p-4 sm:p-6">
          {sortedAttendance.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-elevated)] px-6 py-12 text-center">
              <p className="text-sm font-medium text-[var(--foreground)]">
                No attendance records available
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Select a date above and mark your attendance status.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedAttendance.map((record, index) => {
                const style = attendanceStyles[record.status];
                return (
                  <div
                    key={`${record.id ?? "rec"}-${record.date}-${record.status}-${index}`}
                    className={`flex flex-col gap-3 rounded-xl border p-4 transition-colors sm:flex-row sm:items-center sm:justify-between ${style.rowBg}`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${style.dot}`}
                      />
                      <div>
                        <p className="text-sm font-semibold text-[var(--foreground)]">
                          {formatDisplayDate(record.date)}
                        </p>
                        <p className="text-xs text-[var(--muted)]">
                          {record.date}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${style.badge}`}
                      >
                        {record.status}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeAttendance(record.id)}
                        aria-label={`Remove attendance for ${record.date}`}
                        className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 transition-colors hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25"
                      >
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
  dotClass,
  cardClass,
}: {
  title: string;
  subtitle: string;
  count: number;
  color: string;
  dotClass: string;
  cardClass: string;
}) {
  return (
    <div className={`rounded-xl border p-4 shadow-xs sm:p-5 ${cardClass}`}>
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-[var(--muted)]">{title}</p>
        <span className={`h-2.5 w-2.5 rounded-full ${dotClass}`} />
      </div>

      <p className={`mt-2 text-2xl font-bold tracking-tight ${color}`}>
        {count}
      </p>
      <p className="mt-0.5 text-xs text-[var(--muted)]">{subtitle}</p>
    </div>
  );
}
