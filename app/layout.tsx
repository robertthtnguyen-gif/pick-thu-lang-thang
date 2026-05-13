import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pick Thu Lang Thang – Pickleball Club Sydney",
  description: "Good games. Bad jokes. Sydney based. Friends first. Pickleball always.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
