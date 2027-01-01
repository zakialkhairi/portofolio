import Image from "next/image";
import { MagneticHeroStatus } from "@/components/motion/magnetic-hero-status";
import { siteConfig } from "@/data/site-config";
import portrait from "@/images/profile/zakialkhairi.jpeg";

function Avatar() {
  return (
    <div className="size-20 rounded-full border border-edge-strong p-0.5 sm:size-26">
      <Image
        src={portrait}
        alt={`Portrait of ${siteConfig.name}`}
        sizes="(max-width: 639px) 80px, 104px"
        preload
        className="size-full rounded-full"
      />
    </div>
  );
}

export function HeroSection() {
  return (
    <section id="hero" aria-labelledby="hero-title">
      <MagneticHeroStatus />

      <div className="grid grid-cols-[auto_1fr] bg-bg sm:grid-rows-[1fr_auto_auto]">
        <div className="flex items-center border-r border-edge p-1 sm:row-span-3">
          <Avatar />
        </div>
        <div aria-hidden="true" className="hidden sm:block sm:min-h-6" />
        <div className="flex min-w-0 items-center px-3 py-1.5 sm:border-t sm:border-edge sm:px-4 sm:py-1">
          <h1 id="hero-title" className="title-page font-semibold sm:leading-[1.1]">
            {siteConfig.name}
          </h1>
        </div>
        <p className="border-t border-edge px-3 py-1.5 text-[0.9375rem] leading-5 text-pretty text-fg-muted max-sm:col-span-2 sm:px-4 sm:py-1.5">
          {siteConfig.role}
        </p>
      </div>
    </section>
  );
}
