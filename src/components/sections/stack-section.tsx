import { Box, Cpu, Database, Drama, type LucideIcon, Spline } from "lucide-react";
import Image from "next/image";
import { StaggerItem } from "@/components/motion/stagger-item";
import { Section } from "@/components/shell/section";
import { STACK_ICONS } from "@/data/media";
import { stack, stackLinks } from "@/data/projects";

/** For items without a logo in src/images/stacks. */
const FALLBACK_ICONS: Record<string, LucideIcon> = {
  SQL: Database,
  Motion: Spline,
  ESP32: Cpu,
  Playwright: Drama,
};

const BLACK = "invert light:invert-0";
const DIM = "brightness-150 light:brightness-100";
const PALE = "light:brightness-75";

/**
 * Plain black logos are inverted on dark, never a coloured one. DIM lifts dark blues on dark, PALE
 * deepens light tints on white. Java and Drizzle have a wide empty border.
 */
const ICON_FIXES: Record<string, string | undefined> = {
  "Next.js": BLACK,
  "Express.js": BLACK,
  Vercel: BLACK,
  GitHub: BLACK,
  ChatGPT: BLACK,
  "T3 Code": BLACK,
  MySQL: DIM,
  Netlify: DIM,
  Java: `scale-150 ${DIM}`,
  "Drizzle ORM": "scale-150 light:brightness-60",
  React: PALE,
  "Tailwind CSS": PALE,
  "Node.js": PALE,
  "Redis (Upstash)": PALE,
};

function StackIcon({ name }: { name: string }) {
  const logo = STACK_ICONS[name];
  if (!logo) {
    const Icon = FALLBACK_ICONS[name] ?? Box;
    return <Icon aria-hidden="true" className="size-4 shrink-0 text-fg" strokeWidth={1.5} />;
  }
  return (
    <Image
      src={logo}
      alt=""
      width={16}
      height={16}
      className={`size-4 shrink-0 rounded-[3px] object-contain ${ICON_FIXES[name] ?? ""}`}
    />
  );
}

export function StackSection() {
  return (
    <Section id="stack" title="Stack">
      <dl className="space-y-5 px-4 py-5">
        {stack.map(({ name, items }) => (
          <div key={name} className="grid gap-x-4 gap-y-2 sm:grid-cols-[10.5rem_1fr]">
            <dt className="text-sm leading-8 font-medium text-fg-subtle max-sm:leading-5">{name}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {items.map((item, index) => (
                  <StaggerItem key={item} index={index} className="group">
                    {/* The li keeps still under the pointer, the chip inside it lifts. */}
                    <a
                      href={stackLinks[item]}
                      rel="noopener noreferrer"
                      className="chip inline-flex items-center gap-2 py-1.5 transition-[translate,color,background-color,border-color] motion-safe:group-hover:-translate-y-px"
                    >
                      <StackIcon name={item} />
                      {item}
                    </a>
                  </StaggerItem>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
