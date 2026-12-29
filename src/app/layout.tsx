import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { AmbientFxBar } from "@/components/motion/ambient-fx-bar";
import { DraftingIntro } from "@/components/motion/drafting-intro";
import { MotionProvider } from "@/components/motion/motion-provider";
import { SpecReveal } from "@/components/motion/spec-reveal";
import { BlueprintFooter } from "@/components/shell/blueprint-footer";
import { SiteFrame } from "@/components/shell/site-frame";
import { SysNav } from "@/components/shell/sys-nav";
import { siteConfig } from "@/data/site-config";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  url: siteUrl,
  email: `mailto:${siteConfig.email}`,
  description: siteConfig.description,
  jobTitle: "Computer Engineering Student & Teaching Assistant",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Indonesia",
    department: {
      "@type": "Organization",
      name: "Department of Electrical Engineering, Faculty of Engineering (FTUI)",
    },
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jakarta Selatan",
    addressRegion: "DKI Jakarta",
    addressCountry: "ID",
  },
  sameAs: [siteConfig.social.github, siteConfig.social.linkedin],
  knowsAbout: [
    "Computer Networking",
    "Linux Server Administration",
    "Embedded Systems",
    "IoT",
    "Cyber Security",
    "Full-Stack Web Development",
  ],
};

// Runs before first paint so a saved light theme never flashes dark.
const themeBootScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}`;

// Also before first paint: play the FIG_001 intro once per session, never under reduced motion.
const introBootScript = `try{if(!sessionStorage.getItem("zaki_intro_seen")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){sessionStorage.setItem("zaki_intro_seen","1");document.documentElement.dataset.intro="play"}}catch{}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-1.5 focus:left-1.5 focus:z-(--z-overlay) focus:inline-flex focus:h-11 focus:items-center focus:rounded-sm focus:bg-btn-primary-bg focus:px-4 focus:text-sm focus:font-medium focus:text-btn-primary-fg"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <DraftingIntro />
          <SiteFrame>
            <SysNav />
            {children}
            <BlueprintFooter />
          </SiteFrame>
          <AmbientFxBar />
          <SpecReveal />
        </MotionProvider>
      </body>
    </html>
  );
}
