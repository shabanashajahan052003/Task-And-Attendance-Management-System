import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import { TaskFlowProvider } from "@/components/TaskFlowProvider";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TaskFlow — Task & Attendance Workspace",
  description:
    "Modern, colorful, and clean task and daily attendance management web application.",
};

const themeInitScript = `
(function() {
  try {
    var theme = localStorage.getItem("taskflow-theme");
    if (theme === "dark" || (!theme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    var accent = localStorage.getItem("taskflow-accent");
    if (accent) {
      document.documentElement.setAttribute("data-accent", accent);
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={plusJakarta.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <TaskFlowProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />

            <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
              {children}
            </main>

            <footer className="border-t border-[var(--border)] bg-[var(--surface)]/70 backdrop-blur-sm">
              <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-[var(--muted)] sm:flex-row sm:px-6 lg:px-8">
                <div className="flex items-center gap-2">
                  <span className="brand-gradient inline-block h-2.5 w-2.5 rounded-full" />
                  <span className="font-semibold text-[var(--foreground)]">
                    TaskFlow
                  </span>
                  <span>— Clean Task &amp; Attendance Management</span>
                </div>
                <p>Built for focused daily execution</p>
              </div>
            </footer>
          </div>
        </TaskFlowProvider>
      </body>
    </html>
  );
}
