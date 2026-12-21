
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lead Rescue AI",
  description:
    "Never lose a customer inquiry. Manage leads and follow-ups with AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
