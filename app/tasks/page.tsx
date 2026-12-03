"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  useTaskFlow,
  type TaskStatus,
} from "@/components/TaskFlowProvider";
import TodayDateBadge from "@/components/TodayDateBadge";

type FilterType = "All" | TaskStatus;

const statusStyles: Record<
  TaskStatus,
  {
    dot: string;
    badge: string;
    cardBg: string;
    selectBg: string;
    tabActive: string;
    tabInactive: string;
  }
> = {
  Pending: {
    dot: "bg-rose-600 dark:bg-rose-400",
    badge:
      "bg-rose-100 text-rose-700 dark:bg-rose-500/25 dark:text-rose-200",
    cardBg:
      "border-rose-200 bg-rose-50/85 hover:border-rose-300 dark:border-rose-500/25 dark:bg-rose-500/10 dark:hover:border-rose-500/40",
    selectBg:
      "border-rose-300 bg-rose-100 text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/20 dark:text-rose-200",
    tabActive: "bg-rose-600 text-white shadow-xs",
    tabInactive:
      "border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20",
  },
  "In Progress": {
    dot: "bg-amber-500 dark:bg-amber-400",
    badge:
      "bg-amber-100 text-amber-800 dark:bg-amber-500/25 dark:text-amber-200",
    cardBg:
      "border-amber-200 bg-amber-50/85 hover:border-amber-300 dark:border-amber-500/25 dark:bg-amber-500/10 dark:hover:border-amber-500/40",
    selectBg:
      "border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/20 dark:text-amber-200",
    tabActive: "bg-amber-500 text-white shadow-xs",
    tabInactive:
      "border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20",
  },
  Completed: {
    dot: "bg-emerald-600 dark:bg-emerald-400",
    badge:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/25 dark:text-emerald-200",
    cardBg:
      "border-emerald-200 bg-emerald-50/85 hover:border-emerald-300 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:hover:border-emerald-500/40",
    selectBg:
      "border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/20 dark:text-emerald-200",
    tabActive: "bg-emerald-600 text-white shadow-xs",
    tabInactive:
      "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20",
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
        <div className="h-28 animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--surface)]" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="h-24 animate-pulse rounded-xl border border-[var(--border)] bg-[var(--surface)]"
            />
          ))}
        </div>
        <div className="h-64 animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--surface)]" />
      </div>
    );
  }

  const filterOptions: {
    label: FilterType;
    count: number;
    dot?: string;
    activeClass: string;
    inactiveClass: string;
  }[] = [
    {
      label: "All",
      count: tasks.length,
      activeClass: "bg-[var(--brand)] text-white shadow-xs",
      inactiveClass:
        "border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:border-blue-500/25 dark:bg-blue-500/10 dark:text-blue-300 dark:hover:bg-blue-500/20",
    },
    {
      label: "Pending",
      count: pendingCount,
      dot: statusStyles.Pending.dot,
      activeClass: statusStyles.Pending.tabActive,
      inactiveClass: statusStyles.Pending.tabInactive,
    },
    {
      label: "In Progress",
      count: inProgressCount,
      dot: statusStyles["In Progress"].dot,
      activeClass: statusStyles["In Progress"].tabActive,
      inactiveClass: statusStyles["In Progress"].tabInactive,
    },
    {
      label: "Completed",
      count: completedCount,
      dot: statusStyles.Completed.dot,
      activeClass: statusStyles.Completed.tabActive,
      inactiveClass: statusStyles.Completed.tabInactive,
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Page Header */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-text)]">
              Tasks
            </p>
            <TodayDateBadge />
          </div>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
            Task Management
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Create, filter, and update your daily tasks.
          </p>
        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 dark:border-blue-500/25 dark:bg-blue-500/10">
          <p className="text-xs font-medium text-blue-700 dark:text-blue-300">
            Total Tasks
          </p>
          <p className="mt-1 text-2xl font-bold text-blue-600 dark:text-blue-400">
            {tasks.length}
          </p>
        </div>
      </section>

      {/* Task Summary Cards (matching Attendance summary style) */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <TaskSummaryCard
          title="Pending"
          subtitle="Tasks to start"
          count={pendingCount}
          color="text-rose-600 dark:text-rose-400"
          dotClass={statusStyles.Pending.dot}
          cardClass="border-rose-200 bg-rose-50 dark:border-rose-500/25 dark:bg-rose-500/10"
        />

        <TaskSummaryCard
          title="In Progress"
          subtitle="Currently active"
          count={inProgressCount}
          color="text-amber-600 dark:text-amber-400"
          dotClass={statusStyles["In Progress"].dot}
          cardClass="border-amber-200 bg-amber-50 dark:border-amber-500/25 dark:bg-amber-500/10"
        />

        <TaskSummaryCard
          title="Completed"
          subtitle="Finished tasks"
          count={completedCount}
          color="text-emerald-600 dark:text-emerald-400"
          dotClass={statusStyles.Completed.dot}
          cardClass="border-emerald-200 bg-emerald-50 dark:border-emerald-500/25 dark:bg-emerald-500/10"
        />
      </section>

      {/* Add New Task */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs sm:p-6">
        <h2 className="text-base font-semibold text-[var(--foreground)]">
          Add New Task
        </h2>
        <p className="mt-0.5 text-xs text-[var(--muted)]">
          Enter a task title and press Enter or click Add Task.
        </p>

        <form
          onSubmit={handleAddTask}
          className="mt-4 flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            value={taskInput}
            onChange={(event) => setTaskInput(event.target.value)}
            placeholder="Enter task name..."
            className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] transition-colors focus:border-[var(--brand)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-ring)]"
          />

          <button
            type="submit"
            className="w-full shrink-0 rounded-lg bg-[var(--brand)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-ring)] sm:w-auto"
          >
            Add Task
          </button>
        </form>
      </section>

      {/* Task List */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xs">
        <div className="flex flex-col gap-4 border-b border-[var(--border)] p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-semibold text-[var(--foreground)]">
                Your Tasks
              </h2>
              <p className="mt-0.5 text-xs text-[var(--muted)]">
                Filter by status or search by title.
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <svg
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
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
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] py-2 pr-3 pl-9 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--brand)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-ring)]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {filterOptions.map((option) => {
              const isSelected = filter === option.label;
              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => setFilter(option.label)}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isSelected ? option.activeClass : option.inactiveClass
                  }`}
                >
                  {option.dot && !isSelected && (
                    <span className={`h-2 w-2 rounded-full ${option.dot}`} />
                  )}
                  <span>{option.label}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[11px] font-bold ${
                      isSelected
                        ? "bg-white/25 text-white"
                        : "bg-white/80 text-[var(--foreground)] dark:bg-black/25"
                    }`}
                  >
                    {option.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-4 sm:p-6">
          {filteredTasks.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-elevated)] px-6 py-12 text-center">
              <p className="text-sm font-medium text-[var(--foreground)]">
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
                    className={`flex flex-col gap-3 rounded-xl border p-4 transition-colors sm:flex-row sm:items-center sm:justify-between ${style.cardBg}`}
                  >
                    <div className="flex items-start gap-3 sm:items-center">
                      <span
                        className={`mt-1.5 h-2 w-2 shrink-0 rounded-full sm:mt-0 ${style.dot}`}
                      />
                      <div>
                        <h3 className="text-sm font-medium text-[var(--foreground)] sm:text-base">
                          {task.title}
                        </h3>
                        <span
                          className={`mt-1 inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium ${style.badge}`}
                        >
                          {task.status}
                        </span>
                      </div>
                    </div>

                    <div className="flex w-full items-center justify-between gap-2.5 sm:w-auto sm:justify-start">
                      <TaskStatusDropdown
                        taskTitle={task.title}
                        status={task.status}
                        onChange={(nextStatus) =>
                          changeTaskStatus(task.id, nextStatus)
                        }
                      />

                      <button
                        type="button"
                        onClick={() => deleteTask(task.id)}
                        aria-label={`Delete ${task.title}`}
                        className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 transition-colors hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25"
                      >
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

function TaskStatusDropdown({
  taskTitle,
  status,
  onChange,
}: {
  taskTitle: string;
  status: TaskStatus;
  onChange: (status: TaskStatus) => void;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const style = statusStyles[status];
  const statuses: TaskStatus[] = ["Pending", "In Progress", "Completed"];

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        aria-label={`Change status for ${taskTitle}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--brand-ring)] ${style.selectBg}`}
      >
        <span>{status}</span>
        <svg
          className={`h-3.5 w-3.5 shrink-0 transition-transform ${
            open ? "rotate-180" : ""
          }`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={`Status options for ${taskTitle}`}
          className="absolute left-0 z-20 mt-1.5 w-36 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg sm:left-auto sm:right-0"
        >
          {statuses.map((option) => {
            const optionStyle = statusStyles[option];
            const isSelected = option === status;
            return (
              <button
                key={option}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                  isSelected
                    ? optionStyle.badge
                    : "text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${optionStyle.dot}`} />
                  {option}
                </span>
                {isSelected && (
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function TaskSummaryCard({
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
