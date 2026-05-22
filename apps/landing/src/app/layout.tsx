import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenSprint — project tracking, finally calm.",
  description:
    "The open-source Jira alternative. A focused kanban board that lives on your server — free, GPLv3, and running in under five minutes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <style>{`
          :root {
            --font-serif: "Instrument Serif", "Iowan Old Style", Georgia, serif;
            --font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
            --font-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace;
          }
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
