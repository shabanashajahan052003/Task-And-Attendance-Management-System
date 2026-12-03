"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTaskFlow } from "@/components/TaskFlowProvider";
import ThemeToggle from "@/components/ThemeToggle";
import TodayDateBadge, { getInitials } from "@/components/TodayDateBadge";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard" },
  { href: "/tasks", label: "Tasks" },
  { href: "/attendance", label: "Attendance" },
  { href: "/profile", label: "Profile" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { profile, isLoaded } = useTaskFlow();
  const initials = getInitials(profile.name);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md">
      <div className="flex w-full flex-wrap items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 focus-visible:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--brand)] text-white">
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
              <path d="M9 11l3 3L22 4" />
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
            </svg>
          </span>
          <span className="text-lg font-bold tracking-tight text-[var(--foreground)]">
            TaskFlow
          </span>
        </Link>

        {/* Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="order-3 flex w-full items-center justify-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-1 sm:order-2 sm:w-auto"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex-1 rounded-lg px-2 py-1.5 text-center text-xs font-medium transition-colors sm:flex-initial sm:px-4 sm:text-sm ${
                  isActive
                    ? "bg-[var(--surface)] text-[var(--brand-text)] shadow-xs"
                    : "text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Today Date + Theme + Profile */}
        <div className="order-2 flex items-center gap-2 sm:order-3">
          <div className="hidden lg:block">
            <TodayDateBadge compact />
          </div>

          <ThemeToggle />

          <Link
            href="/profile"
            aria-label="Open profile"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--brand)] text-[11px] font-bold text-white">
              {isLoaded ? initials : "TF"}
            </span>
            <span className="hidden max-w-28 truncate md:inline">
              {isLoaded ? profile.name : "Profile"}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
