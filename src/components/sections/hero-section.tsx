import Image from "next/image";
import { MagneticHeroStatus } from "@/components/motion/magnetic-hero-status";
import { siteConfig } from "@/data/site-config";
import portrait from "@/images/profile/zakialkhairi.jpeg";

function Avatar() {
  return (
    <div className="size-24 rounded-full border border-edge-strong p-1 sm:size-28">
      {/* The photo shows the whole upper body. The zoom crops it to head and shoulders. */}
      <div className="size-full overflow-hidden rounded-full">
        <Image
          src={portrait}
          alt={`Portrait of ${siteConfig.name}`}
          sizes="214px"
          preload
          className="origin-[50%_26%] scale-190"
        />
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section id="hero" aria-labelledby="hero-title">
      <MagneticHeroStatus />

      <div className="grid grid-cols-[auto_1fr] bg-bg">
        <div className="flex items-center border-r border-edge p-1.5 sm:row-span-2">
          <Avatar />
        </div>
        <div className="flex min-w-0 items-end px-4 py-3 max-sm:items-center">
          <h1 id="hero-title" className="title-page">
            {siteConfig.name}
          </h1>
        </div>
        <p className="border-t border-edge px-4 py-3 text-[0.9375rem] text-pretty text-fg-muted max-sm:col-span-2">
          {siteConfig.role}
        </p>
      </div>
    </section>
  );
}
