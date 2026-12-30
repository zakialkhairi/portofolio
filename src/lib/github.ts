import {
  type CalendarWeek,
  type Day,
  fromCalendar,
  lastWeeks,
  type Level,
  placeholderDays,
} from "@/lib/contributions";

/** total is null when no source answered. The days are then a placeholder without counts. */
export type Contributions = { days: Day[]; total: number | null };

const HOUR = 3600;

const QUERY = `query ($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`;

type CalendarResponse = {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: { totalContributions?: number; weeks?: CalendarWeek[] };
      };
    } | null;
  };
};

type PublicResponse = {
  total?: { lastYear?: number };
  contributions?: { date: string; count: number; level: Level }[];
};

async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

function check(total: number | undefined, days: Day[] | undefined): Contributions {
  const grid = lastWeeks(days ?? []);
  if (typeof total !== "number" || !grid.length) throw new Error("no complete contribution calendar");
  return { total, days: grid };
}

/** Runs on the server only: the token never reaches the browser. */
async function fromGraphQL(login: string, token: string) {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: QUERY, variables: { login } }),
    signal: AbortSignal.timeout(4000),
    next: { revalidate: HOUR },
  });
  const calendar = (await readJson<CalendarResponse>(response)).data?.user?.contributionsCollection
    ?.contributionCalendar;
  return check(calendar?.totalContributions, calendar?.weeks && fromCalendar(calendar.weeks));
}

/** Public mirror of the GitHub profile calendar. Needs no token. */
async function fromPublicApi(login: string) {
  const response = await fetch(`https://github-contributions-api.jogruber.de/v4/${login}?y=last`, {
    signal: AbortSignal.timeout(4000),
    next: { revalidate: HOUR },
  });
  const { total, contributions } = await readJson<PublicResponse>(response);
  return check(total?.lastYear, contributions);
}

export async function getContributions(login: string): Promise<Contributions> {
  const token = process.env.GITHUB_TOKEN;

  if (token) {
    try {
      return await fromGraphQL(login, token);
    } catch (error) {
      console.error("GitHub GraphQL contributions:", error);
    }
  }

  try {
    return await fromPublicApi(login);
  } catch (error) {
    console.error("Public GitHub contributions:", error);
    return { total: null, days: placeholderDays(new Date()) };
  }
}
