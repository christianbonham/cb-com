import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/styles/vars.css";
import "@/styles/global.css";
import "@/styles/typography.css";

import PageBackground from "@/components/background/Background";
import { resume } from "@/lib/resume";

export const metadata: Metadata = {
  title: `${resume.contact.name} - Resume`,
  description: resume.headline,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Runs before paint so the saved mode and colour apply without a flash. */}
        <script src="/darkmode.js" />
      </head>
      <body>
        <PageBackground />
        {children}
      </body>
    </html>
  );
}
