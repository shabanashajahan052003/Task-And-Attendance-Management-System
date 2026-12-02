"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import {
  useTaskFlow,
  type AttendanceStatus,
  type TaskStatus,
} from "@/components/TaskFlowProvider";

const statusConfig: Record<
  TaskStatus,
  {
    badge: string;
    dot: string;
    activeTab: string;
    ring: string;
  }
> = {
  Pending: {
    badge:
      "bg-rose-50 text-rose-700 ring-1 ring-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-500/30",
    dot: "bg-rose-500",
    activeTab:
      "bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-sm shadow-rose-500/25",
    ring: "border-rose-500/30",
  },
  "In Progress": {
    badge:
      "bg-amber-50 text-amber-700 ring-1 ring-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30",
    dot: "bg-amber-500",
    activeTab:
      "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-sm shadow-amber-500/25",
    ring: "border-amber-500/30",
  },
  Completed: {
    badge:
      "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30",
    dot: "bg-emerald-500",
    activeTab:
      "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-sm shadow-emerald-500/25",
    ring: "border-emerald-500/30",
  },
};

const attendanceBadgeConfig: Record<AttendanceStatus, string> = {
  Present:
    "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30",
  Absent:
    "bg-rose-50 text-rose-700 ring-1 ring-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-500/30",
  Leave:
    "bg-amber-50 text-amber-700 ring-1 ring-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30",
};

export default function DashboardPage() {
  const { tasks, attendance, isLoaded } = useTaskFlow();
  const [selectedStatus, setSelectedStatus] = useState<TaskStatus>("Pending");

  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter((t) => t.status === "Pending").length;
  const inProgressTasks = tasks.filter(
    (t) => t.status === "In Progress"
  ).length;
  const completedTasks = tasks.filter((t) => t.status === "Completed").length;

  const presentDays = attendance.filter((r) => r.status === "Present").length;
  const absentDays = attendance.filter((r) => r.status === "Absent").length;
  const leaveDays = attendance.filter((r) => r.status === "Leave").length;
  const totalAttendance = attendance.length;
  const attendanceRate =
    totalAttendance > 0
      ? Math.round((presentDays / totalAttendance) * 100)
      : 0;

  const filteredTasks = tasks
    .filter((task) => task.status === selectedStatus)
    .slice()
    .reverse();

  const recentAttendance = attendance
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);

  const taskCompletion =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const completedPct =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const inProgressPct =
    totalTasks > 0 ? Math.round((inProgressTasks / totalTasks) * 100) : 0;
  const pendingPct =
    totalTasks > 0 ? Math.max(0, 100 - completedPct - inProgressPct) : 0;

  if (!isLoaded) {
    return (
      <div className="space-y-6">
        <div className="h-40 animate-pulse rounded-3xl border border-[var(--border)] bg-[var(--surface)]" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {Array.from({ length: 5 }).map((_, idx) => (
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
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
        <div className="brand-gradient pointer-events-none absolute inset-x-0 top-0 h-1.5" />
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-20 blur-3xl"
          style={{ background: "var(--brand-gradient)" }}
        />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs font-semibold text-[var(--brand-text)]">
              <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />
              Workspace Overview
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
              Stay organized and{" "}
              <span className="brand-gradient-text">on schedule</span>
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Monitor task velocity, track active milestones, and review your
              daily attendance from one unified dashboard.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/tasks"
                className="brand-gradient inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:opacity-95 hover:shadow-lg"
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
                  <path d="M12 5v14" />
                  <path d="M5 12h14" />
                </svg>
                Manage Tasks
              </Link>

              <Link
                href="/attendance"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]"
              >
                Mark Attendance
              </Link>
            </div>
          </div>

          {/* Completion Progress Highlight Card */}
          <div className="w-full shrink-0 rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5 lg:w-72">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                Completion Rate
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                {completedTasks}/{totalTasks} done
              </span>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-4xl font-bold tracking-tight text-[var(--foreground)]">
                {taskCompletion}%
              </span>
              <span className="text-xs text-[var(--muted)]">of all tasks</span>
            </div>

            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
              <div
                className="brand-gradient h-full rounded-full transition-all duration-500"
                style={{ width: `${taskCompletion}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* KPI Statistics Grid */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          title="Total Tasks"
          value={totalTasks}
          subtitle="All tracked items"
          iconBg="bg-[var(--brand-soft)] text-[var(--brand-text)]"
          barClass="brand-gradient"
          icon={
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 6h13" />
              <path d="M8 12h13" />
              <path d="M8 18h13" />
              <path d="M3 6h.01" />
              <path d="M3 12h.01" />
              <path d="M3 18h.01" />
            </svg>
          }
        />

        <StatCard
          title="Pending"
          value={pendingTasks}
          subtitle="Waiting to start"
          valueColor="text-rose-600 dark:text-rose-400"
          iconBg="bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300"
          barClass="bg-gradient-to-r from-rose-500 to-pink-500"
          icon={
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          }
        />

        <StatCard
          title="In Progress"
          value={inProgressTasks}
          subtitle="Currently active"
          valueColor="text-amber-600 dark:text-amber-400"
          iconBg="bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300"
          barClass="bg-gradient-to-r from-amber-500 to-orange-500"
          icon={
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 2v4" />
              <path d="m16.2 7.8 2.9-2.9" />
              <path d="M18 12h4" />
              <path d="m16.2 16.2 2.9 2.9" />
              <path d="M12 18v4" />
              <path d="m4.9 19.1 2.9-2.9" />
              <path d="M2 12h4" />
              <path d="m4.9 4.9 2.9 2.9" />
            </svg>
          }
        />

        <StatCard
          title="Completed"
          value={completedTasks}
          subtitle="Finished tasks"
          valueColor="text-emerald-600 dark:text-emerald-400"
          iconBg="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300"
          barClass="bg-gradient-to-r from-emerald-500 to-teal-500"
          icon={
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          }
        />

        <StatCard
          title="Present Days"
          value={presentDays}
          subtitle={`${attendanceRate}% attendance`}
          valueColor="text-violet-600 dark:text-violet-400"
          iconBg="bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300"
          barClass="bg-gradient-to-r from-violet-500 to-fuchsia-500"
          icon={
            <svg
              className="h-5 w-5"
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
              <path d="m9 16 2 2 4-4" />
            </svg>
          }
        />
      </section>

      {/* Main Content Split: Task Overview + Insights Sidebar */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Task Overview Board */}
        <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-sm lg:col-span-2">
          <div className="flex flex-col justify-between gap-3 border-b border-[var(--border)] px-6 py-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-[var(--foreground)]">
                Task Overview
              </h2>
              <p className="mt-0.5 text-sm text-[var(--muted)]">
                Browse your tasks grouped by workflow status.
              </p>
            </div>

            <Link
              href="/tasks"
              className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-[var(--brand-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--brand-text)] transition-opacity hover:opacity-85"
            >
              Open Task Board
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </div>

          {/* Status Tabs */}
          <div className="border-b border-[var(--border)] bg-[var(--surface-elevated)]/60 px-6 py-4">
            <div className="flex flex-wrap gap-2">
              <StatusTab
                label="Pending"
                count={pendingTasks}
                selected={selectedStatus === "Pending"}
                onClick={() => setSelectedStatus("Pending")}
              />
              <StatusTab
                label="In Progress"
                count={inProgressTasks}
                selected={selectedStatus === "In Progress"}
                onClick={() => setSelectedStatus("In Progress")}
              />
              <StatusTab
                label="Completed"
                count={completedTasks}
                selected={selectedStatus === "Completed"}
                onClick={() => setSelectedStatus("Completed")}
              />
            </div>
          </div>

          {/* Task List */}
          <div className="p-6">
            {filteredTasks.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-elevated)] px-6 py-12 text-center">
                <p className="text-sm font-semibold text-[var(--foreground)]">
                  No {selectedStatus.toLowerCase()} tasks
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Tasks marked as {selectedStatus.toLowerCase()} will show up
                  here automatically.
                </p>
                <Link
                  href="/tasks"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[var(--brand-soft)] px-4 py-2 text-xs font-semibold text-[var(--brand-text)] hover:opacity-85"
                >
                  Create a task
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredTasks.map((task, index) => (
                  <div
                    key={`${task.id ?? "task"}-${task.title}-${index}`}
                    className="group flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)]/50 px-4 py-3.5 transition-all hover:border-[var(--border-strong)] hover:bg-[var(--surface)] hover:shadow-xs sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                          statusConfig[task.status].dot
                        }`}
                      />
                      <span
                        className={`text-sm font-semibold ${
                          task.status === "Completed"
                            ? "text-[var(--muted)] line-through"
                            : "text-[var(--foreground)]"
                        }`}
                      >
                        {task.title}
                      </span>
                    </div>

                    <StatusBadge status={task.status} />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-[var(--border)] bg-[var(--surface-elevated)]/70 px-6 py-3">
            <p className="text-xs font-medium text-[var(--muted)]">
              Showing {filteredTasks.length} {selectedStatus.toLowerCase()}{" "}
              task(s) out of {totalTasks} total
            </p>
          </div>
        </div>

        {/* Right Column: Insights & Attendance Snapshot */}
        <div className="space-y-6">
          {/* Task Breakdown Card */}
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
            <h2 className="text-base font-bold text-[var(--foreground)]">
              Task Distribution
            </h2>
            <p className="mt-0.5 text-xs text-[var(--muted)]">
              Visual split across your workflow stages
            </p>

            <div className="mt-5 flex h-3 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
              {totalTasks > 0 ? (
                <>
                  <div
                    className="h-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${completedPct}%` }}
                    title={`Completed: ${completedPct}%`}
                  />
                  <div
                    className="h-full bg-amber-500 transition-all duration-500"
                    style={{ width: `${inProgressPct}%` }}
                    title={`In Progress: ${inProgressPct}%`}
                  />
                  <div
                    className="h-full bg-rose-500 transition-all duration-500"
                    style={{ width: `${pendingPct}%` }}
                    title={`Pending: ${pendingPct}%`}
                  />
                </>
              ) : (
                <div className="h-full w-full bg-[var(--surface-muted)]" />
              )}
            </div>

            <div className="mt-5 space-y-2.5 text-xs">
              <DistributionRow
                label="Completed"
                count={completedTasks}
                percent={completedPct}
                dotClass="bg-emerald-500"
              />
              <DistributionRow
                label="In Progress"
                count={inProgressTasks}
                percent={inProgressPct}
                dotClass="bg-amber-500"
              />
              <DistributionRow
                label="Pending"
                count={pendingTasks}
                percent={pendingPct}
                dotClass="bg-rose-500"
              />
            </div>
          </div>

          {/* Attendance Snapshot Card */}
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[var(--foreground)]">
                  Attendance Snapshot
                </h2>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  Recent daily check-ins
                </p>
              </div>
              <Link
                href="/attendance"
                className="text-xs font-semibold text-[var(--brand-text)] hover:underline"
              >
                View all
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-2xl bg-emerald-50/80 p-3 text-center dark:bg-emerald-500/10">
                <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  Present
                </p>
                <p className="mt-1 text-lg font-bold text-emerald-700 dark:text-emerald-300">
                  {presentDays}
                </p>
              </div>
              <div className="rounded-2xl bg-rose-50/80 p-3 text-center dark:bg-rose-500/10">
                <p className="text-[11px] font-semibold text-rose-700 dark:text-rose-300">
                  Absent
                </p>
                <p className="mt-1 text-lg font-bold text-rose-700 dark:text-rose-300">
                  {absentDays}
                </p>
              </div>
              <div className="rounded-2xl bg-amber-50/80 p-3 text-center dark:bg-amber-500/10">
                <p className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                  Leave
                </p>
                <p className="mt-1 text-lg font-bold text-amber-700 dark:text-amber-300">
                  {leaveDays}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {recentAttendance.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-5 text-center text-xs text-[var(--muted)]">
                  No attendance marked yet.
                </p>
              ) : (
                recentAttendance.map((record, index) => (
                  <div
                    key={`${record.id ?? "rec"}-${record.date}-${record.status}-${index}`}
                    className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]/60 px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-semibold text-[var(--foreground)]">
                      {record.date}
                    </span>
                    <span
                      className={`rounded-lg px-2.5 py-1 font-semibold ${
                        attendanceBadgeConfig[record.status]
                      }`}
                    >
                      {record.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon,
  iconBg,
  barClass,
  valueColor = "text-[var(--foreground)]",
}: {
  title: string;
  value: number;
  subtitle: string;
  icon: ReactNode;
  iconBg: string;
  barClass: string;
  valueColor?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className={`absolute inset-x-0 top-0 h-1 ${barClass}`} />

      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
            {title}
          </p>
          <p className={`mt-2 text-3xl font-bold tracking-tight ${valueColor}`}>
            {value}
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

function StatusTab({
  label,
  count,
  selected,
  onClick,
}: {
  label: TaskStatus;
  count: number;
  selected: boolean;
  onClick: () => void;
}) {
  const config = statusConfig[label];

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
        selected
          ? config.activeTab
          : "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
      }`}
    >
      {!selected && (
        <span className={`h-2 w-2 rounded-full ${config.dot}`} />
      )}

      <span>{label}</span>

      <span
        className={`rounded-lg px-2 py-0.5 text-xs font-bold ${
          selected
            ? "bg-white/20 text-white"
            : "bg-[var(--surface-muted)] text-[var(--foreground)]"
        }`}
      >
        {count}
      </span>
    </button>
  );
}

function StatusBadge({ status }: { status: TaskStatus }) {
  const config = statusConfig[status];
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold ${config.badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      {status}
    </span>
  );
}

function DistributionRow({
  label,
  count,
  percent,
  dotClass,
}: {
  label: string;
  count: number;
  percent: number;
  dotClass: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className={`h-2.5 w-2.5 rounded-full ${dotClass}`} />
        <span className="font-medium text-[var(--foreground)]">{label}</span>
      </div>
      <div className="flex items-center gap-2 text-[var(--muted)]">
        <span className="font-semibold text-[var(--foreground)]">{count}</span>
        <span>({percent}%)</span>
      </div>
    </div>
  );
}
