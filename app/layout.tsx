import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WorkYodha — Executive Dashboard",
  description: "AI COO execution command layer",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body bg-void text-ink">{children}</body>
    </html>
  );
}
