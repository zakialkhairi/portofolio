import { HeatmapWave, WaveColumn } from "@/components/motion/heatmap-wave";
import { Section } from "@/components/shell/section";
import { siteConfig } from "@/data/site-config";
import { type Day, type Level, WEEKS } from "@/lib/contributions";
import { getContributions } from "@/lib/github";

const LEVELS: Record<Level, string> = {
  0: "bg-level-0",
  1: "bg-level-1",
  2: "bg-level-2",
  3: "bg-level-3",
  4: "bg-level-4",
};
const CELL = "size-[10px] rounded-[2px] sm:size-[11px]";

const monthOf = (date: string) =>
  new Date(date).toLocaleString("en-US", { month: "short", timeZone: "UTC" });

function describe({ date, count }: Day) {
  return count === null ? undefined : `${date}: ${count} contribution${count === 1 ? "" : "s"}`;
}

export async function GithubContributions() {
  const { days, total } = await getContributions(siteConfig.githubLogin);
  const weeks = Array.from({ length: WEEKS }, (_, week) => days.slice(week * 7, week * 7 + 7));
  const summary =
    total === null
      ? "GitHub activity temporarily unavailable"
      : `${total.toLocaleString("en-US")} contributions in the last year`;

  return (
    <Section id="github" title="GitHub contributions">
      <div className="px-4 py-4">
        {/* The rtl box opens on the newest weeks when it has to scroll. */}
        <div dir="rtl" className="overflow-x-auto pb-1 [scrollbar-width:none]">
          <HeatmapWave label={summary}>
            {weeks.map((week, index) => (
              <WaveColumn key={week[0].date} index={index}>
                {/* A month label sits over the first full week of that month. */}
                <span className="h-4 w-0 text-[10px] leading-3 whitespace-nowrap text-fg-subtle">
                  {Number(week[0].date.slice(8)) <= 7 && index < WEEKS - 1 && monthOf(week[0].date)}
                </span>
                {week.map((day) => (
                  <span key={day.date} data-tip={describe(day)} className={`${CELL} ${LEVELS[day.level]}`} />
                ))}
              </WaveColumn>
            ))}
          </HeatmapWave>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="meta">
            {summary} · {total === null ? "Profile" : "Source"}:{" "}
            <a href={siteConfig.social.github} rel="noopener noreferrer" className="text-link">
              GitHub
            </a>
          </p>
          {total !== null && (
            <p aria-hidden="true" className="meta flex items-center gap-[3px]">
              <span className="mr-1">Less</span>
              {Object.values(LEVELS).map((level) => (
                <span key={level} className={`${CELL} ${level}`} />
              ))}
              <span className="ml-1">More</span>
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}
