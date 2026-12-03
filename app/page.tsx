"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import {
  useTaskFlow,
  type AttendanceStatus,
  type TaskStatus,
} from "@/components/TaskFlowProvider";
import TodayDateBadge, { useTodayDate } from "@/components/TodayDateBadge";

const statusConfig: Record<
  TaskStatus,
  {
    badge: string;
    dot: string;
    tabActive: string;
    tabInactive: string;
    rowBg: string;
  }
> = {
  Pending: {
    badge:
      "bg-rose-100 text-rose-700 dark:bg-rose-500/25 dark:text-rose-200",
    dot: "bg-rose-600 dark:bg-rose-400",
    tabActive: "bg-rose-600 text-white shadow-xs",
    tabInactive:
      "border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20",
    rowBg:
      "border-rose-200 bg-rose-50/85 hover:border-rose-300 dark:border-rose-500/25 dark:bg-rose-500/10 dark:hover:border-rose-500/40",
  },
  "In Progress": {
    badge:
      "bg-amber-100 text-amber-800 dark:bg-amber-500/25 dark:text-amber-200",
    dot: "bg-amber-500 dark:bg-amber-400",
    tabActive: "bg-amber-500 text-white shadow-xs",
    tabInactive:
      "border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20",
    rowBg:
      "border-amber-200 bg-amber-50/85 hover:border-amber-300 dark:border-amber-500/25 dark:bg-amber-500/10 dark:hover:border-amber-500/40",
  },
  Completed: {
    badge:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/25 dark:text-emerald-200",
    dot: "bg-emerald-600 dark:bg-emerald-400",
    tabActive: "bg-emerald-600 text-white shadow-xs",
    tabInactive:
      "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20",
    rowBg:
      "border-emerald-200 bg-emerald-50/85 hover:border-emerald-300 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:hover:border-emerald-500/40",
  },
};

const attendanceBadgeConfig: Record<AttendanceStatus, string> = {
  Present:
    "bg-emerald-100/80 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
  Absent:
    "bg-rose-100/80 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300",
  Leave:
    "bg-amber-100/80 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300",
};

export default function DashboardPage() {
  const { tasks, attendance, profile, isLoaded } = useTaskFlow();
  const [selectedStatus, setSelectedStatus] = useState<TaskStatus>("Pending");
  const { iso: todayIso } = useTodayDate();
  const todayAttendance = todayIso
    ? attendance.find((record) => record.date === todayIso)
    : undefined;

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
        <div className="h-32 animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--surface)]" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {Array.from({ length: 5 }).map((_, idx) => (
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
      <section className="flex flex-col justify-between gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs sm:p-6 lg:flex-row lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-text)]">
              Overview
            </p>
            <TodayDateBadge />
            {todayIso && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium ${
                  todayAttendance
                    ? attendanceBadgeConfig[todayAttendance.status]
                    : "border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--muted)]"
                }`}
              >
                Today&apos;s Attendance:{" "}
                {todayAttendance ? todayAttendance.status : "Not marked"}
              </span>
            )}
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
            Welcome, {profile.name}
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {profile.role} &middot; {profile.department} &mdash; Track daily
            tasks and monitor attendance.
          </p>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <Link
              href="/tasks"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--brand)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--brand-hover)] sm:w-auto"
            >
              Manage Tasks
            </Link>

            <Link
              href="/attendance"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)] sm:w-auto"
            >
              Mark Attendance
            </Link>
          </div>
        </div>

        {/* Completion Progress Card */}
        <div className="w-full shrink-0 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-4 sm:p-5 lg:w-72">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[var(--muted)]">
              Task completion
            </span>
            <span className="font-semibold text-[var(--foreground)]">
              {completedTasks} of {totalTasks}
            </span>
          </div>

          <p className="mt-2 text-3xl font-bold tracking-tight text-[var(--foreground)]">
            {taskCompletion}%
          </p>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
            <div
              className="h-full rounded-full bg-[var(--brand)] transition-all duration-300"
              style={{ width: `${taskCompletion}%` }}
            />
          </div>
        </div>
      </section>

      {/* KPI Statistics */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        <StatCard
          title="Total Tasks"
          value={totalTasks}
          subtitle="All items"
          className="col-span-2 border-blue-200/80 bg-blue-50/70 sm:col-span-1 dark:border-blue-500/25 dark:bg-blue-500/10"
          valueColor="text-blue-700 dark:text-blue-300"
          icon={
            <svg
              className="h-4 w-4 text-blue-600 dark:text-blue-400"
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
          subtitle="To do"
          className="border-rose-200/80 bg-rose-50/70 dark:border-rose-500/25 dark:bg-rose-500/10"
          valueColor="text-rose-600 dark:text-rose-400"
          icon={
            <span className="h-2.5 w-2.5 rounded-full bg-rose-600 dark:bg-rose-400" />
          }
        />

        <StatCard
          title="In Progress"
          value={inProgressTasks}
          subtitle="Active"
          className="border-amber-200/80 bg-amber-50/70 dark:border-amber-500/25 dark:bg-amber-500/10"
          valueColor="text-amber-600 dark:text-amber-400"
          icon={
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500 dark:bg-amber-400" />
          }
        />

        <StatCard
          title="Completed"
          value={completedTasks}
          subtitle="Finished"
          className="border-emerald-200/80 bg-emerald-50/70 dark:border-emerald-500/25 dark:bg-emerald-500/10"
          valueColor="text-emerald-600 dark:text-emerald-400"
          icon={
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
          }
        />

        <StatCard
          title="Present Days"
          value={presentDays}
          subtitle={`${attendanceRate}% rate`}
          className="border-emerald-200/80 bg-emerald-50/70 dark:border-emerald-500/25 dark:bg-emerald-500/10"
          valueColor="text-emerald-600 dark:text-emerald-400"
          icon={
            <svg
              className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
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
          }
        />
      </section>

      {/* Main Content Split */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Task Overview */}
        <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xs lg:col-span-2">
          <div className="flex flex-col justify-between gap-2 border-b border-[var(--border)] px-5 py-4 sm:flex-row sm:items-center sm:px-6 sm:py-5">
            <div>
              <h2 className="text-base font-semibold text-[var(--foreground)]">
                Task Overview
              </h2>
              <p className="mt-0.5 text-sm text-[var(--muted)]">
                Review tasks by status.
              </p>
            </div>

            <Link
              href="/tasks"
              className="w-fit text-sm font-medium text-[var(--brand-text)] hover:underline"
            >
              View all tasks
            </Link>
          </div>

          {/* Status Tabs */}
          <div className="border-b border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-3.5 sm:px-6">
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
          <div className="p-4 sm:p-6">
            {filteredTasks.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-elevated)] px-6 py-12 text-center">
                <p className="text-sm font-medium text-[var(--foreground)]">
                  No {selectedStatus.toLowerCase()} tasks
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Tasks with this status will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredTasks.map((task, index) => {
                  const style = statusConfig[task.status];
                  return (
                    <div
                      key={`${task.id ?? "task"}-${task.title}-${index}`}
                      className={`flex flex-col justify-between gap-2.5 rounded-xl border px-4 py-3.5 transition-colors sm:flex-row sm:items-center ${style.rowBg}`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full ${style.dot}`}
                        />
                        <span
                          className={`text-sm font-medium ${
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
                  );
                })}
              </div>
            )}
          </div>

          <div className="border-t border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-3 sm:px-6">
            <p className="text-xs text-[var(--muted)]">
              Showing {filteredTasks.length} {selectedStatus.toLowerCase()}{" "}
              task(s)
            </p>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Task Breakdown */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs sm:p-6">
            <h2 className="text-base font-semibold text-[var(--foreground)]">
              Task Distribution
            </h2>
            <p className="mt-0.5 text-xs text-[var(--muted)]">
              Breakdown across workflow stages
            </p>

            <div className="mt-4 flex h-2 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
              {totalTasks > 0 && (
                <>
                  <div
                    className="h-full bg-emerald-600 dark:bg-emerald-500"
                    style={{ width: `${completedPct}%` }}
                  />
                  <div
                    className="h-full bg-amber-500"
                    style={{ width: `${inProgressPct}%` }}
                  />
                  <div
                    className="h-full bg-rose-600 dark:bg-rose-500"
                    style={{ width: `${pendingPct}%` }}
                  />
                </>
              )}
            </div>

            <div className="mt-4 space-y-2.5 text-xs">
              <DistributionRow
                label="Completed"
                count={completedTasks}
                percent={completedPct}
                dotClass="bg-emerald-600 dark:bg-emerald-500"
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
                dotClass="bg-rose-600 dark:bg-rose-500"
              />
            </div>
          </div>

          {/* Attendance Snapshot */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[var(--foreground)]">
                Attendance
              </h2>
              <Link
                href="/attendance"
                className="text-xs font-medium text-[var(--brand-text)] hover:underline"
              >
                Manage
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/70 p-2.5 dark:border-emerald-500/25 dark:bg-emerald-500/10">
                <p className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  Present
                </p>
                <p className="mt-1 text-lg font-bold text-emerald-600 dark:text-emerald-400">
                  {presentDays}
                </p>
              </div>
              <div className="rounded-xl border border-rose-200/80 bg-rose-50/70 p-2.5 dark:border-rose-500/25 dark:bg-rose-500/10">
                <p className="text-[11px] font-medium text-rose-700 dark:text-rose-300">
                  Absent
                </p>
                <p className="mt-1 text-lg font-bold text-rose-600 dark:text-rose-400">
                  {absentDays}
                </p>
              </div>
              <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-2.5 dark:border-amber-500/25 dark:bg-amber-500/10">
                <p className="text-[11px] font-medium text-amber-700 dark:text-amber-300">
                  Leave
                </p>
                <p className="mt-1 text-lg font-bold text-amber-600 dark:text-amber-400">
                  {leaveDays}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {recentAttendance.length === 0 ? (
                <p className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-5 text-center text-xs text-[var(--muted)]">
                  No attendance records yet.
                </p>
              ) : (
                recentAttendance.map((record, index) => (
                  <div
                    key={`${record.id ?? "rec"}-${record.date}-${record.status}-${index}`}
                    className="flex items-center justify-between rounded-xl border border-[var(--border)] px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-medium text-[var(--foreground)]">
                      {record.date}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 font-medium ${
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
  className = "border-[var(--border)] bg-[var(--surface)]",
  valueColor = "text-[var(--foreground)]",
}: {
  title: string;
  value: number;
  subtitle: string;
  icon: ReactNode;
  className?: string;
  valueColor?: string;
}) {
  return (
    <div className={`rounded-xl border p-4 shadow-xs sm:p-5 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-[var(--muted)]">{title}</p>
        <span className="flex h-6 w-6 shrink-0 items-center justify-center">
          {icon}
        </span>
      </div>

      <p className={`mt-2 text-2xl font-bold tracking-tight ${valueColor}`}>
        {value}
      </p>
      <p className="mt-0.5 text-xs text-[var(--muted)]">{subtitle}</p>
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
      className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
        selected ? config.tabActive : config.tabInactive
      }`}
    >
      {!selected && (
        <span className={`h-2 w-2 rounded-full ${config.dot}`} />
      )}
      <span>{label}</span>
      <span
        className={`rounded px-1.5 py-0.5 text-[11px] font-bold ${
          selected
            ? "bg-white/25 text-white"
            : "bg-white/70 text-[var(--foreground)] dark:bg-black/25"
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
      className={`inline-flex w-fit items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${config.badge}`}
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
        <span className={`h-2 w-2 rounded-full ${dotClass}`} />
        <span className="font-medium text-[var(--foreground)]">{label}</span>
      </div>
      <div className="flex items-center gap-2 text-[var(--muted)]">
        <span className="font-semibold text-[var(--foreground)]">{count}</span>
        <span>({percent}%)</span>
      </div>
    </div>
  );
}
