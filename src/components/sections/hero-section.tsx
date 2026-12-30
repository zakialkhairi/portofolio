import Image from "next/image";
import { ZkMark } from "@/components/shell/marks";
import { siteConfig } from "@/data/site-config";

function Avatar() {
  const shape = "size-full rounded-full";
  return (
    <div className="size-24 rounded-full border border-edge p-1 sm:size-28">
      {siteConfig.avatar ? (
        <Image
          src={siteConfig.avatar}
          alt={`Portrait of ${siteConfig.name}`}
          width={112}
          height={112}
          preload
          className={`${shape} object-cover grayscale`}
        />
      ) : (
        <span
          aria-hidden="true"
          className={`${shape} flex items-center justify-center border border-edge bg-surface text-2xl font-medium tracking-[-0.03em] text-fg-muted sm:text-[1.75rem]`}
        >
          {siteConfig.monogram}
        </span>
      )}
    </div>
  );
}

export function HeroSection() {
  return (
    <section id="hero" aria-labelledby="hero-title">
      <div className="hatch screen-line-after flex h-36 items-center justify-center sm:h-44">
        <div data-hero-mark className="text-fg-subtle">
          <ZkMark className="h-12 sm:h-14" />
        </div>
      </div>

      <div className="grid grid-cols-[auto_1fr]">
        <div className="flex items-center border-r border-edge p-1.5 sm:row-span-2">
          <Avatar />
        </div>
        <div className="flex min-w-0 items-end px-4 py-3 max-sm:items-center">
          <h1 id="hero-title" className="title-page">
            {siteConfig.name}
          </h1>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-edge px-4 py-3 max-sm:col-span-2">
          <p className="text-sm text-pretty text-fg-muted">{siteConfig.role}</p>
          <p className="tag inline-flex items-center gap-2 py-1">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-status" />
            {siteConfig.availability}
          </p>
        </div>
      </div>
    </section>
  );
}
