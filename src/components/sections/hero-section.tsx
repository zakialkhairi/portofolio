import { MagneticHeroStatus } from "@/components/motion/magnetic-hero-status";
import { ProfileAvatarSwitcher } from "@/components/motion/profile-avatar-switcher";
import { ScrambleText } from "@/components/motion/scramble-text";
import { siteConfig } from "@/data/site-config";

export function HeroSection() {
  return (
    <section id="hero" aria-labelledby="hero-title">
      <MagneticHeroStatus />

      <div className="grid grid-cols-[auto_1fr] bg-bg sm:grid-rows-[1fr_auto_auto]">
        <div className="flex items-center border-r border-edge p-1 sm:row-span-3">
          <ProfileAvatarSwitcher name={siteConfig.name} />
        </div>
        <div aria-hidden="true" className="hidden sm:block sm:min-h-6" />
        <div className="flex min-w-0 items-center px-3 py-1.5 sm:border-t sm:border-edge sm:px-4 sm:py-1">
          <ScrambleText
            as="h1"
            id="hero-title"
            text={siteConfig.name}
            startDelay={0}
            duration={680}
            frameInterval={40}
            className="title-page w-full font-semibold sm:leading-[1.1]"
          />
        </div>
        <p className="border-t border-edge px-3 py-1.5 text-[0.9375rem] leading-5 text-pretty text-fg-muted max-sm:col-span-2 sm:px-4 sm:py-1.5">
          <ScrambleText
            text={siteConfig.role}
            startDelay={140}
            duration={700}
            frameInterval={38}
          />
        </p>
      </div>
    </section>
  );
}
