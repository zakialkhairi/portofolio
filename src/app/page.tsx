import type { ReactNode } from "react";
import { HatchDivider } from "@/components/shell/hatch-divider";
import { LiveClockWib } from "@/components/shell/live-clock-wib";
import { siteConfig } from "@/data/site-config";

type Slot = { label: string; size: string };

const FULL = "col-span-2 md:col-span-12";
const HALF = "col-span-2 md:col-span-6";
const THIRD = "col-span-2 md:col-span-4";
const QUARTER = "md:col-span-3";

const rows = (size: string, labels: string[]): Slot[] =>
  labels.map((label) => ({ label, size }));

// Empty frames at the proportions from DESIGN_SPEC 5.2. Phase 2 replaces each list with real content.
const modules: { id: string; title: string; slots: Slot[] }[] = [
  {
    id: "about",
    title: "About",
    slots: [
      { label: "Profile", size: `${FULL} min-h-40` },
      ...rows(`${QUARTER} min-h-28`, ["Core builds", "Systems", "Credentials", "Availability"]),
    ],
  },
  {
    id: "github",
    title: "GitHub Matrix",
    slots: [{ label: "52-week contributions", size: `${FULL} min-h-44` }],
  },
  {
    id: "stack",
    title: "Stack",
    slots: rows(`${FULL} min-h-16`, [
      "01 // Languages",
      "02 // Frontend & UI",
      "03 // Backend & Data",
      "04 // Systems, Network & IoT",
      "05 // Tooling & Security",
    ]),
  },
  {
    id: "experience",
    title: "Experience",
    slots: rows(`${FULL} min-h-28`, ["Teaching Assistant, Matematika Lanjut", "IME FTUI"]),
  },
  {
    id: "projects",
    title: "Projects",
    slots: [
      { label: "Lintara", size: `${FULL} min-h-72` },
      ...rows(`${HALF} min-h-52`, [
        "Finpro Kemjar",
        "ESP32 Smart Solar Tracker & BMS",
        "Multimodal Route Processing",
        "Applytics",
      ]),
    ],
  },
  {
    id: "labs",
    title: "Labs",
    slots: rows(`${FULL} min-h-14`, [
      "OS Linux C Suite",
      "AVR Assembly ATmega328P",
      "16-Channel Parallel Sorting Network",
      "Jetpack Joyride Backend",
    ]),
  },
  {
    id: "contact",
    title: "Education & Contact",
    slots: [
      ...rows(`${HALF} min-h-28`, ["Universitas Indonesia", "SMA Negeri 8 Jakarta"]),
      ...rows(`${THIRD} min-h-24`, [
        "CCNA: Introduction to Networks",
        "CCNA: Switching, Routing, and Wireless Essentials",
        "Red Hat: Linux Fundamentals",
      ]),
      ...rows(`${QUARTER} min-h-16`, ["GitHub", "LinkedIn", "Email", "CV"]),
    ],
  },
];

function Module({
  id,
  index,
  labelledBy,
  children,
}: {
  id: string;
  index: number;
  labelledBy: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy}>
      <HatchDivider label={`SEC_${String(index).padStart(2, "0")}`} />
      <div className="mx-auto max-w-3xl">{children}</div>
    </section>
  );
}

function Overview() {
  return (
    <Module id="overview" index={1} labelledBy="overview-title">
      <div className="grid grid-cols-[5.5rem_1fr] md:grid-cols-[11rem_1fr]">
        <div className="flex aspect-square items-end border-r border-b border-edge p-3 md:row-span-2 md:aspect-auto md:p-6 xl:px-8">
          <span className="cad-label">Avatar</span>
        </div>
        <div className="flex min-w-0 items-center border-b border-edge px-4 py-4 md:border-b-0 md:px-6 md:pt-10 md:pb-0 xl:px-8">
          <h1
            id="overview-title"
            className="font-display text-[clamp(2rem,4.5vw,3rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-fg"
          >
            {siteConfig.name}
          </h1>
        </div>
        <div className="col-span-2 space-y-3 border-b border-edge px-4 py-6 text-[0.9375rem] leading-[1.65] md:col-span-1 md:px-6 md:pt-4 md:pb-10 md:text-base xl:px-8">
          <p className="text-pretty text-fg-secondary">{siteConfig.description}</p>
          <p className="text-pretty text-fg-muted">
            This site is being rebuilt. The sections below are empty frames until their content is
            ready.
          </p>
        </div>
      </div>
      <dl className="grid gap-px bg-edge md:grid-cols-2">
        <div className="bg-bg px-4 py-4 md:px-6 xl:px-8">
          <dt className="cad-label">LOCATION</dt>
          <dd className="mt-1 text-sm text-fg-secondary">{siteConfig.location}</dd>
        </div>
        <div className="bg-bg px-4 py-4 md:px-6 xl:px-8">
          <dt className="cad-label">LOCAL TIME</dt>
          <dd className="mt-1">
            <LiveClockWib />
          </dd>
        </div>
      </dl>
    </Module>
  );
}

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="-mt-px outline-none">
      <Overview />
      {modules.map(({ id, title, slots }, index) => (
        <Module key={id} id={id} index={index + 2} labelledBy={`${id}-title`}>
          <h2
            id={`${id}-title`}
            className="px-4 pt-10 pb-5 font-display text-[clamp(1.375rem,2.2vw,1.75rem)] leading-[1.18] font-medium tracking-[-0.02em] text-fg md:px-6 md:pt-14 md:pb-6 xl:px-8"
          >
            {title}
          </h2>
          <ul className="grid grid-cols-2 gap-px border-t border-edge bg-edge md:grid-cols-12">
            {slots.map(({ label, size }) => (
              <li key={label} className={`cad-label bg-bg px-4 py-4 md:px-6 xl:px-8 ${size}`}>
                {label}
              </li>
            ))}
          </ul>
        </Module>
      ))}
      <HatchDivider />
    </main>
  );
}
