"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type AccentTheme = "indigo" | "ocean" | "emerald" | "sunset" | "violet";

const ACCENT_OPTIONS: {
  id: AccentTheme;
  label: string;
  swatch: string;
}[] = [
  { id: "indigo", label: "Indigo", swatch: "#4f46e5" },
  { id: "ocean", label: "Ocean", swatch: "#0284c7" },
  { id: "emerald", label: "Emerald", swatch: "#059669" },
  { id: "sunset", label: "Sunset", swatch: "#e11d48" },
  { id: "violet", label: "Violet", swatch: "#7c3aed" },
];

const THEME_EVENT = "taskflow-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getIsDarkSnapshot(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

function getAccentSnapshot(): AccentTheme {
  if (typeof document === "undefined") return "indigo";
  const attr = document.documentElement.getAttribute("data-accent");
  if (
    attr === "indigo" ||
    attr === "ocean" ||
    attr === "emerald" ||
    attr === "sunset" ||
    attr === "violet"
  ) {
    return attr;
  }
  return "indigo";
}

function getMountedSnapshot(): boolean {
  return true;
}

function getServerMountedSnapshot(): boolean {
  return false;
}

export default function ThemeToggle() {
  const mounted = useSyncExternalStore(
    subscribeTheme,
    getMountedSnapshot,
    getServerMountedSnapshot
  );

  const isDark = useSyncExternalStore(
    subscribeTheme,
    getIsDarkSnapshot,
    () => false
  );

  const accent = useSyncExternalStore(
    subscribeTheme,
    getAccentSnapshot,
    () => "indigo" as AccentTheme
  );

  const [paletteOpen, setPaletteOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setPaletteOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  function toggleTheme() {
    const nextDark = !isDark;
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("taskflow-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("taskflow-theme", "light");
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  function selectAccent(nextAccent: AccentTheme) {
    document.documentElement.setAttribute("data-accent", nextAccent);
    localStorage.setItem("taskflow-accent", nextAccent);
    window.dispatchEvent(new Event(THEME_EVENT));
    setPaletteOpen(false);
  }

  const activeOption =
    ACCENT_OPTIONS.find((item) => item.id === accent) ?? ACCENT_OPTIONS[0];

  return (
    <div className="flex items-center gap-2">
      {/* Color Accent Theme Selector */}
      <div className="relative" ref={menuRef}>
        <button
          type="button"
          onClick={() => setPaletteOpen((open) => !open)}
          aria-label="Choose color theme"
          aria-expanded={paletteOpen}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--foreground)] shadow-xs transition-all hover:border-[var(--border-strong)] hover:bg-[var(--surface-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
        >
          <span
            className="h-3.5 w-3.5 rounded-full ring-2 ring-white/70 dark:ring-slate-900/70"
            style={{ backgroundColor: mounted ? activeOption.swatch : "#4f46e5" }}
          />
          <span className="hidden sm:inline">
            {mounted ? activeOption.label : "Indigo"}
          </span>
          <svg
            className={`h-3.5 w-3.5 text-[var(--muted)] transition-transform ${
              paletteOpen ? "rotate-180" : ""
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

        {paletteOpen && (
          <div className="absolute right-0 mt-2 w-44 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-xl ring-1 ring-black/5 dark:ring-white/10">
            <p className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
              Color Theme
            </p>
            <div className="space-y-0.5">
              {ACCENT_OPTIONS.map((option) => {
                const selected = option.id === accent;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => selectAccent(option.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                      selected
                        ? "bg-[var(--brand-soft)] text-[var(--brand-text)]"
                        : "text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="h-3.5 w-3.5 rounded-full shadow-xs"
                        style={{ backgroundColor: option.swatch }}
                      />
                      {option.label}
                    </span>
                    {selected && (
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
          </div>
        )}
      </div>

      {/* Light / Dark Mode Toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--foreground)] shadow-xs transition-all hover:border-[var(--border-strong)] hover:bg-[var(--surface-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
      >
        {mounted && isDark ? (
          <>
            <svg
              className="h-4 w-4 text-amber-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m6.34 17.66-1.41 1.41" />
              <path d="m19.07 4.93-1.41 1.41" />
            </svg>
            <span className="hidden sm:inline">Light</span>
          </>
        ) : (
          <>
            <svg
              className="h-4 w-4 text-[var(--brand-text)]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
            <span className="hidden sm:inline">Dark</span>
          </>
        )}
      </button>
    </div>
  );
}
