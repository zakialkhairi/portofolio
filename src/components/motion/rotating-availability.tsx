import { siteConfig } from "@/data/site-config";

/** The availability line and its variants, one at a time. Screen readers get the first one only. */
export function RotatingAvailability() {
  return (
    <span className="grid overflow-hidden">
      {[siteConfig.availability, ...siteConfig.availabilityVariants].map((line, index) => (
        <span key={line} aria-hidden={index > 0 || undefined} className="phrase content-center [grid-area:1/1]">
          {line}
        </span>
      ))}
    </span>
  );
}
