"use client";

import { useState, type FormEvent } from "react";
import {
  useTaskFlow,
  type UserProfile,
} from "@/components/TaskFlowProvider";
import TodayDateBadge, { getInitials } from "@/components/TodayDateBadge";

export default function ProfilePage() {
  const { tasks, attendance, profile, updateProfile, isLoaded } =
    useTaskFlow();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "Completed").length;
  const pendingTasks = tasks.filter((t) => t.status === "Pending").length;
  const completionRate =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const totalAttendance = attendance.length;
  const presentDays = attendance.filter((r) => r.status === "Present").length;
  const attendanceRate =
    totalAttendance > 0
      ? Math.round((presentDays / totalAttendance) * 100)
      : 0;

  if (!isLoaded) {
    return (
      <div className="space-y-6">
        <div className="h-32 animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--surface)]" />
        <div className="h-72 animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--surface)]" />
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Profile Header */}
      <section className="flex flex-col justify-between gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs sm:p-6 lg:flex-row lg:items-center">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[var(--brand)] text-xl font-bold text-white">
            {getInitials(profile.name)}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-text)]">
                Profile
              </p>
              <span className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted)]">
                {profile.employeeId}
              </span>
            </div>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
              {profile.name}
            </h1>
            <p className="mt-0.5 text-sm text-[var(--muted)]">
              {profile.role} &middot; {profile.department}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <TodayDateBadge />
        </div>
      </section>

      {/* Monitoring Performance Summary */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 shadow-xs sm:p-5 dark:border-blue-500/25 dark:bg-blue-500/10">
          <p className="text-xs font-medium text-[var(--muted)]">Total Tasks</p>
          <p className="mt-2 text-2xl font-bold text-blue-700 dark:text-blue-300">
            {totalTasks}
          </p>
          <p className="mt-0.5 text-xs text-[var(--muted)]">
            {pendingTasks} pending
          </p>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 shadow-xs sm:p-5 dark:border-emerald-500/25 dark:bg-emerald-500/10">
          <p className="text-xs font-medium text-[var(--muted)]">
            Task Completion
          </p>
          <p className="mt-2 text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {completionRate}%
          </p>
          <p className="mt-0.5 text-xs text-[var(--muted)]">
            {completedTasks} completed
          </p>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 shadow-xs sm:p-5 dark:border-emerald-500/25 dark:bg-emerald-500/10">
          <p className="text-xs font-medium text-[var(--muted)]">
            Present Days
          </p>
          <p className="mt-2 text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {presentDays}
          </p>
          <p className="mt-0.5 text-xs text-[var(--muted)]">
            Out of {totalAttendance} logs
          </p>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 shadow-xs sm:p-5 dark:border-amber-500/25 dark:bg-amber-500/10">
          <p className="text-xs font-medium text-[var(--muted)]">
            Attendance Rate
          </p>
          <p className="mt-2 text-2xl font-bold text-amber-600 dark:text-amber-400">
            {attendanceRate}%
          </p>
          <p className="mt-0.5 text-xs text-[var(--muted)]">Overall ratio</p>
        </div>
      </section>

      {/* Profile Settings Form */}
      <ProfileForm
        key={`${profile.name}-${profile.role}-${profile.department}-${profile.employeeId}-${profile.email}`}
        initialProfile={profile}
        onSave={updateProfile}
      />
    </div>
  );
}

function ProfileForm({
  initialProfile,
  onSave,
}: {
  initialProfile: UserProfile;
  onSave: (profile: UserProfile) => void;
}) {
  const [formState, setFormState] = useState<UserProfile>(initialProfile);
  const [savedNotice, setSavedNotice] = useState(false);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSave(formState);
    setSavedNotice(true);
  }

  function handleChange(field: keyof UserProfile, value: string) {
    setSavedNotice(false);
    setFormState((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs sm:p-6">
      <div className="flex flex-col justify-between gap-2 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Account Details
          </h2>
          <p className="mt-0.5 text-xs text-[var(--muted)]">
            Update your name, role, and workspace identification.
          </p>
        </div>

        {savedNotice && (
          <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
            Profile saved
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="profile-name"
              className="mb-1.5 block text-xs font-medium text-[var(--muted)]"
            >
              Full Name
            </label>
            <input
              id="profile-name"
              type="text"
              value={formState.name}
              onChange={(event) => handleChange("name", event.target.value)}
              placeholder="Enter full name"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--brand)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-ring)]"
            />
          </div>

          <div>
            <label
              htmlFor="profile-role"
              className="mb-1.5 block text-xs font-medium text-[var(--muted)]"
            >
              Role / Title
            </label>
            <input
              id="profile-role"
              type="text"
              value={formState.role}
              onChange={(event) => handleChange("role", event.target.value)}
              placeholder="e.g., Operations Lead"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--brand)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-ring)]"
            />
          </div>

          <div>
            <label
              htmlFor="profile-department"
              className="mb-1.5 block text-xs font-medium text-[var(--muted)]"
            >
              Department
            </label>
            <input
              id="profile-department"
              type="text"
              value={formState.department}
              onChange={(event) =>
                handleChange("department", event.target.value)
              }
              placeholder="e.g., Product & Delivery"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--brand)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-ring)]"
            />
          </div>

          <div>
            <label
              htmlFor="profile-id"
              className="mb-1.5 block text-xs font-medium text-[var(--muted)]"
            >
              Employee ID
            </label>
            <input
              id="profile-id"
              type="text"
              value={formState.employeeId}
              onChange={(event) =>
                handleChange("employeeId", event.target.value)
              }
              placeholder="e.g., TF-1024"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--brand)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-ring)]"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="profile-email"
              className="mb-1.5 block text-xs font-medium text-[var(--muted)]"
            >
              Work Email
            </label>
            <input
              id="profile-email"
              type="email"
              value={formState.email}
              onChange={(event) => handleChange("email", event.target.value)}
              placeholder="name@company.com"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--brand)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-ring)]"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="w-full rounded-lg bg-[var(--brand)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-ring)] sm:w-auto"
          >
            Save Profile
          </button>
        </div>
      </form>
    </section>
  );
}
