"use client";

import { useState, type FormEvent } from "react";
import {
  useTaskFlow,
  type TaskStatus,
} from "@/components/TaskFlowProvider";

type FilterType = "All" | TaskStatus;

const statusStyles: Record<
  TaskStatus,
  {
    dot: string;
    badge: string;
    borderLeft: string;
  }
> = {
  Pending: {
    dot: "bg-rose-500",
    badge:
      "bg-rose-50 text-rose-700 ring-1 ring-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-500/30",
    borderLeft: "border-l-rose-500",
  },
  "In Progress": {
    dot: "bg-amber-500",
    badge:
      "bg-amber-50 text-amber-700 ring-1 ring-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30",
    borderLeft: "border-l-amber-500",
  },
  Completed: {
    dot: "bg-emerald-500",
    badge:
      "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30",
    borderLeft: "border-l-emerald-500",
  },
};

export default function TasksPage() {
  const {
    tasks,
    addTask,
    changeTaskStatus,
    deleteTask,
    isLoaded,
  } = useTaskFlow();

  const [taskInput, setTaskInput] = useState("");
  const [filter, setFilter] = useState<FilterType>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const pendingCount = tasks.filter((t) => t.status === "Pending").length;
  const inProgressCount = tasks.filter(
    (t) => t.status === "In Progress"
  ).length;
  const completedCount = tasks.filter((t) => t.status === "Completed").length;

  const filteredTasks = tasks
    .filter((task) => {
      if (filter !== "All" && task.status !== filter) {
        return false;
      }
      if (
        searchQuery.trim() &&
        !task.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    })
    .slice()
    .reverse();

  function handleAddTask(event?: FormEvent) {
    event?.preventDefault();
    if (!taskInput.trim()) {
      return;
    }

    addTask(taskInput);
    setTaskInput("");
  }

  if (!isLoaded) {
    return (
      <div className="space-y-6">
        <div className="h-32 animate-pulse rounded-3xl border border-[var(--border)] bg-[var(--surface)]" />
        <div className="h-28 animate-pulse rounded-3xl border border-[var(--border)] bg-[var(--surface)]" />
        <div className="h-64 animate-pulse rounded-3xl border border-[var(--border)] bg-[var(--surface)]" />
      </div>
    );
  }

  const filterOptions: {
    label: FilterType;
    count: number;
    dot?: string;
  }[] = [
    { label: "All", count: tasks.length },
    { label: "Pending", count: pendingCount, dot: "bg-rose-500" },
    { label: "In Progress", count: inProgressCount, dot: "bg-amber-500" },
    { label: "Completed", count: completedCount, dot: "bg-emerald-500" },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
        <div className="brand-gradient pointer-events-none absolute inset-x-0 top-0 h-1.5" />

        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs font-semibold text-[var(--brand-text)]">
              <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />
              Task Workspace
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--foreground)]">
              Task Management
            </h1>
            <p className="mt-1.5 text-sm text-[var(--muted)] sm:text-base">
              Create, prioritize, and update the status of your daily work.
            </p>
          </div>

          {/* Summary Pills */}
          <div className="flex flex-wrap gap-2.5">
            <SummaryPill
              label="Total"
              count={tasks.length}
              className="bg-[var(--brand-soft)] text-[var(--brand-text)]"
            />
            <SummaryPill
              label="Pending"
              count={pendingCount}
              className="bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
            />
            <SummaryPill
              label="In Progress"
              count={inProgressCount}
              className="bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
            />
            <SummaryPill
              label="Completed"
              count={completedCount}
              className="bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
            />
          </div>
        </div>
      </section>

      {/* Add New Task Card */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand-text)]">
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
          </span>
          <div>
            <h2 className="text-lg font-bold text-[var(--foreground)]">
              Add New Task
            </h2>
            <p className="text-xs text-[var(--muted)]">
              Press Enter or click Add Task to create an item immediately.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleAddTask}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <input
              type="text"
              value={taskInput}
              onChange={(event) => setTaskInput(event.target.value)}
              placeholder="e.g., Prepare quarterly roadmap presentation..."
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3 text-sm font-medium text-[var(--foreground)] placeholder:text-[var(--muted)] transition-colors focus:border-[var(--brand)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-ring)]"
            />
          </div>

          <button
            type="submit"
            className="brand-gradient inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:opacity-95 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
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
            Add Task
          </button>
        </form>
      </section>

      {/* Task List Section */}
      <section className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
        <div className="flex flex-col gap-4 border-b border-[var(--border)] p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-[var(--foreground)]">
                Your Tasks
              </h2>
              <p className="mt-0.5 text-xs text-[var(--muted)]">
                Filter by status or search by task title.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <svg
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search tasks..."
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] py-2 pr-3.5 pl-9 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--brand)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-ring)]"
              />
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {filterOptions.map((option) => {
              const isSelected = filter === option.label;
              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => setFilter(option.label)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                    isSelected
                      ? "brand-gradient text-white shadow-sm"
                      : "border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {option.dot && !isSelected && (
                    <span className={`h-2 w-2 rounded-full ${option.dot}`} />
                  )}
                  <span>{option.label}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-[var(--surface-muted)] text-[var(--foreground)]"
                    }`}
                  >
                    {option.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tasks List Content */}
        <div className="p-6">
          {filteredTasks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-elevated)] px-6 py-14 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand-soft)] text-[var(--brand-text)]">
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 11l3 3L22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              </div>
              <p className="mt-4 text-sm font-semibold text-[var(--foreground)]">
                No tasks found
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                {searchQuery.trim()
                  ? "Try clearing your search query or changing the status filter."
                  : "Add a new task above to get started."}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTasks.map((task, index) => {
                const style = statusStyles[task.status];
                return (
                  <div
                    key={`${task.id ?? "task"}-${task.title}-${index}`}
                    className={`group flex flex-col gap-4 rounded-2xl border border-[var(--border)] border-l-4 ${style.borderLeft} bg-[var(--surface-elevated)]/55 p-4 transition-all hover:border-[var(--border-strong)] hover:bg-[var(--surface)] hover:shadow-sm sm:flex-row sm:items-center sm:justify-between`}
                  >
                    <div className="flex items-start gap-3.5 sm:items-center">
                      <span
                        className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full sm:mt-0 ${style.dot}`}
                      />
                      <div>
                        <h3
                          className={`text-sm font-semibold sm:text-base ${
                            task.status === "Completed"
                              ? "text-[var(--muted)] line-through"
                              : "text-[var(--foreground)]"
                          }`}
                        >
                          {task.title}
                        </h3>
                        <div className="mt-1.5 flex items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-0.5 text-xs font-semibold ${style.badge}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
                            />
                            {task.status}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <select
                        aria-label={`Change status for ${task.title}`}
                        value={task.status}
                        onChange={(event) =>
                          changeTaskStatus(
                            task.id,
                            event.target.value as TaskStatus
                          )
                        }
                        className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--foreground)] shadow-xs transition-colors focus:border-[var(--brand)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-ring)]"
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => deleteTask(task.id)}
                        aria-label={`Delete ${task.title}`}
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
                        Delete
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

function SummaryPill({
  label,
  count,
  className,
}: {
  label: string;
  count: number;
  className: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-semibold ${className}`}
    >
      <span>{label}</span>
      <span className="rounded-lg bg-white/60 px-2 py-0.5 font-bold dark:bg-black/25">
        {count}
      </span>
    </div>
  );
}
