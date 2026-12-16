import type { Metadata } from "next";
import "./ops.css";

export const metadata: Metadata = { title: "Luna ops", robots: { index: false, follow: false } };

export default function OpsLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* Reload every minute so the board stays live without any JavaScript */}
      <head><meta httpEquiv="refresh" content="60" /></head>
      <body>{children}</body>
    </html>
  );
}
