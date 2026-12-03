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
    "Clean and professional task and daily attendance management application.",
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

            <main className="w-full flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
              {children}
            </main>

            <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
              <div className="flex w-full flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-[var(--muted)] sm:flex-row sm:px-6 lg:px-8">
                <span className="font-medium text-[var(--foreground)]">
                  TaskFlow
                </span>
                <span>Task &amp; Attendance Management</span>
              </div>
            </footer>
          </div>
        </TaskFlowProvider>
      </body>
    </html>
  );
}
