import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { BlueprintFooter } from "@/components/shell/blueprint-footer";
import { SiteFrame } from "@/components/shell/site-frame";
import { SysNav } from "@/components/shell/sys-nav";
import { siteConfig } from "@/data/site-config";
import "./globals.css";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const chillax = localFont({
  src: [
    { path: "../../public/fonts/chillax/Chillax-Medium.woff2", weight: "500" },
    { path: "../../public/fonts/chillax/Chillax-Semibold.woff2", weight: "600" },
  ],
  variable: "--font-chillax",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.name,
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: siteConfig.name,
    description: siteConfig.description,
  },
};

// Runs before first paint so a saved light theme never flashes dark.
const themeBootScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${chillax.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-1.5 focus:left-1.5 focus:z-(--z-overlay) focus:inline-flex focus:h-11 focus:items-center focus:rounded-sm focus:bg-btn-primary-bg focus:px-4 focus:text-sm focus:font-medium focus:text-btn-primary-fg"
        >
          Skip to main content
        </a>
        <SiteFrame>
          <SysNav />
          {children}
          <BlueprintFooter />
        </SiteFrame>
      </body>
    </html>
  );
}
