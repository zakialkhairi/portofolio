import type { Metadata } from "next";
import { Funnel_Display, Funnel_Sans, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/motion/motion-provider";
import { PanelSeparator } from "@/components/shell/panel-separator";
import { SiteHeader } from "@/components/shell/site-header";
import { WeatherProvider } from "@/components/weather/weather-provider";
import { siteConfig } from "@/data/site-config";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

// Closest open matches for the reference fonts: docs/FIGMA_TOKENS_EXTRACTED.md, section 4.
const funnelDisplay = Funnel_Display({ subsets: ["latin"], variable: "--font-funnel-display" });
const funnelSans = Funnel_Sans({ subsets: ["latin"], variable: "--font-funnel-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  // The dark one has its own black tile, because some browsers ignore media and take the last icon.
  icons: {
    icon: [
      { url: "/favicon-light.png", media: "(prefers-color-scheme: light)" },
      { url: "/favicon-dark.png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/favicon-dark.png",
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    // "./" resolves to the path of each page. A fixed URL makes every shared link count as the home page.
    url: "./",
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
  jobTitle: "Computer Engineering Student",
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

// Runs before first paint so a saved light theme never flashes dark. Reveals start hidden in the
// server HTML: if none has hydrated after 4s (lost script, slow network), show them all.
const bootScript = `{const d=document.documentElement.dataset;try{if(localStorage.getItem("theme")==="light")d.theme="light"}catch{}setTimeout(()=>{if(!("hydrated"in d)&&document.querySelector("[data-reveal]"))d.revealAll=""},4000)}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${funnelDisplay.variable} ${funnelSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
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
          className="sr-only focus:not-sr-only focus:fixed focus:top-1.5 focus:left-1.5 focus:z-40 focus:inline-flex focus:h-11 focus:items-center focus:rounded-md focus:bg-fg focus:px-4 focus:text-sm focus:font-medium focus:text-bg"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <WeatherProvider>
            <div className="relative flex min-h-dvh flex-col overflow-x-clip">
              <SiteHeader />
              <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col border-x border-edge">
                {children}
                <PanelSeparator />
              </div>
            </div>
          </WeatherProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
