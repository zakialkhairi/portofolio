export type Level = 0 | 1 | 2 | 3 | 4;

/** count is null in the sample preview, so no invented number can reach the UI. */
export type Day = { date: string; level: Level; count: number | null };

export type CalendarWeek = {
  contributionDays: { date: string; contributionCount: number; contributionLevel: string }[];
};

export const WEEKS = 52;

const DAY_MS = 86_400_000;

const LEVELS: Record<string, Level> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

/** Flattens GitHub's Sunday-first weeks, so index / 7 is the column and index % 7 is the row. */
export function fromCalendar(weeks: CalendarWeek[]): Day[] {
  return weeks.slice(-WEEKS).flatMap(({ contributionDays }) =>
    contributionDays.map(({ date, contributionCount, contributionLevel }) => ({
      date,
      count: contributionCount,
      level: LEVELS[contributionLevel] ?? 0,
    })),
  );
}

/** Regular diagonal bands: it shows every hatch level and cannot be mistaken for real activity. */
export function sampleDays(now: Date): Day[] {
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const length = (WEEKS - 1) * 7 + now.getUTCDay() + 1;

  return Array.from({ length }, (_, index) => {
    const band = Math.floor(((Math.floor(index / 7) + (index % 7)) % 20) / 4);
    return {
      date: new Date(today - (length - 1 - index) * DAY_MS).toISOString().slice(0, 10),
      level: band as Level,
      count: null,
    };
  });
}
