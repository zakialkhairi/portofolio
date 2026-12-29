import Image from "next/image";
import type { ReactNode } from "react";
import { BlueprintMonogram } from "@/components/motion/blueprint-monogram";
import { CopyEmail } from "@/components/shell/copy-email";
import { LiveClockWib } from "@/components/shell/live-clock-wib";
import { siteConfig } from "@/data/site-config";

function Avatar() {
  if (siteConfig.avatar) {
    return (
      <Image
        src={siteConfig.avatar}
        alt={`Portrait of ${siteConfig.name}`}
        width={128}
        height={128}
        preload
        className="size-14 rounded-full object-cover object-top grayscale md:size-32"
      />
    );
  }

  // Crossed box: the drafting convention for an opening that is not filled in yet.
  return (
    <svg
      viewBox="0 0 128 128"
      role="img"
      aria-label="Portrait placeholder"
      className="size-14 fill-none stroke-edge-interactive md:size-32"
    >
      <circle cx="64" cy="64" r="63.5" vectorEffect="non-scaling-stroke" />
      <path d="M19 19L109 109M109 19L19 109" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Fact({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gutter bg-bg py-3">
      <dt className="cad-label">{term}</dt>
      <dd className="flex min-h-11 items-center text-sm text-fg-secondary">{children}</dd>
    </div>
  );
}

const withoutProtocol = (url: string) => url.replace(/^https:\/\/(www\.)?|\/$/g, "");

export function HeroOverview() {
  return (
    <section id="overview" aria-labelledby="overview-title">
      <div className="hatch-fill border-b border-edge">
        <BlueprintMonogram />
      </div>

      <div className="mx-auto max-w-3xl">
        <div className="grid grid-cols-[5.5rem_1fr] border-b border-edge md:grid-cols-[11rem_1fr]">
          <div className="flex items-center justify-center border-r border-edge max-md:border-b md:row-span-2">
            <Avatar />
          </div>
          <div className="gutter flex min-w-0 items-center py-4 max-md:border-b max-md:border-edge md:pt-8 md:pb-0">
            <h1 id="overview-title" className="display-1">
              {siteConfig.name}
            </h1>
          </div>
          <div className="gutter py-6 max-md:col-span-2 md:pt-4 md:pb-8">
            <p className="cad-label">{siteConfig.microLabel}</p>
            <p className="prose-body mt-2">{siteConfig.description}</p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-status-bg px-3 py-1 text-sm text-status">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              {siteConfig.availability}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={siteConfig.cv} className="btn btn-primary">
                Download CV (PDF)
              </a>
              <a href={siteConfig.social.github} className="btn">
                View GitHub
              </a>
            </div>
          </div>
        </div>

        <dl className="grid gap-px bg-edge md:grid-cols-2">
          <Fact term="LOCATION">{siteConfig.location}</Fact>
          <Fact term="LOCAL TIME">
            <LiveClockWib />
          </Fact>
          <Fact term="EMAIL">
            <CopyEmail email={siteConfig.email} />
          </Fact>
          <Fact term="GRADUATION">{siteConfig.graduation}</Fact>
          <Fact term="GITHUB">
            <a href={siteConfig.social.github} className="text-link">
              {withoutProtocol(siteConfig.social.github)}
            </a>
          </Fact>
          <Fact term="LINKEDIN">
            <a href={siteConfig.social.linkedin} className="text-link">
              {withoutProtocol(siteConfig.social.linkedin)}
            </a>
          </Fact>
        </dl>
      </div>
    </section>
  );
}
