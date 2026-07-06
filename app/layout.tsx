import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Zaki Al Khairi",
  description:
    "Portfolio of Muhammad Zaki Al Khairi, a Computer Engineering student focused on full-stack web development, data management, AI integration, embedded systems, and networking.",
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
