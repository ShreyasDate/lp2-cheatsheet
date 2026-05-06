import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LP2 Cheat Sheet",
  description: "Quick access to LP2 assignments with browser and terminal-friendly output.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
