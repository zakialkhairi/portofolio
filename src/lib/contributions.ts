export type Level = 0 | 1 | 2 | 3 | 4;

/** count is null in the placeholder grid, so no invented number can reach the UI. */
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

/** Flattens the weeks of GitHub's GraphQL calendar. */
export function fromCalendar(weeks: CalendarWeek[]): Day[] {
  return weeks.flatMap(({ contributionDays }) =>
    contributionDays.map(({ date, contributionCount, contributionLevel }) => ({
      date,
      count: contributionCount,
      level: LEVELS[contributionLevel] ?? 0,
    })),
  );
}

/** Days from the first Sunday of a 52-column grid up to a last day with this UTC weekday. */
const gridLength = (weekday: number) => (WEEKS - 1) * 7 + weekday + 1;

const isValid = ({ date, level, count }: Day) =>
  !Number.isNaN(Date.parse(date)) && [0, 1, 2, 3, 4].includes(level) && Number.isFinite(count);

/**
 * Keeps the last 52 Sunday-first weeks, so index / 7 is the column and index % 7 is the row.
 * Empty when the source sent too few days or a malformed one: the graph needs every cell.
 */
export function lastWeeks(days: Day[]): Day[] {
  const last = days.at(-1);
  if (!last) return [];
  const length = gridLength(new Date(last.date).getUTCDay());
  const grid = days.slice(-length);
  return grid.length === length && grid.every(isValid) ? grid : [];
}

/** Fixed scatter of about one cell in eight, without a visible repeat. */
const isScattered = (index: number) => Math.abs(Math.sin((index + 1) * 12.9898) * 43758.5453) % 1 < 0.12;

/** Quiet grid for when GitHub cannot be reached: levels 0 and 1 only, and no counts. */
export function placeholderDays(now: Date): Day[] {
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const length = gridLength(now.getUTCDay());

  return Array.from({ length }, (_, index) => ({
    date: new Date(today - (length - 1 - index) * DAY_MS).toISOString().slice(0, 10),
    level: isScattered(index) ? 1 : 0,
    count: null,
  }));
}
