import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const eixample = localFont({
  src: [
    {
      path: "../public/fonts/fonnts.com-Eixample_Villa_Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/fonnts.com-Eixample_Villa_Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/fonnts.com-Eixample_Villa_Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/fonnts.com-Eixample_Villa_ExtraBold.otf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-eixample",
});

export const metadata: Metadata = {
  title: "Under Maintenance — Muhammad Zaki Al Khairi",
  description:
    "Muhammad Zaki Al Khairi's portfolio is under maintenance and will be back online soon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={eixample.variable}>
      <body>{children}</body>
    </html>
  );
}
