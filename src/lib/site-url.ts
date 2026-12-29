import { siteConfig } from "@/data/site-config";

/** Resolves NEXT_PUBLIC_SITE_URL safely, falling back to the canonical Vercel URL. */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return siteConfig.url;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return siteConfig.url;
    return parsed.origin + parsed.pathname.replace(/\/+$/, "");
  } catch {
    return siteConfig.url;
  }
}
