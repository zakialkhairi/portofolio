import { type CalendarWeek, type Day, fromCalendar, sampleDays } from "@/lib/contributions";

export type Contributions =
  | { source: "live"; days: Day[] }
  | { source: "sample"; days: Day[] }
  | { source: "error" };

type CalendarResponse = {
  data?: {
    user?: { contributionsCollection?: { contributionCalendar?: { weeks?: CalendarWeek[] } } } | null;
  };
};

const QUERY = `query ($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`;

/** Runs on the server only: the token never reaches the browser. */
export async function getContributions(login: string): Promise<Contributions> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return { source: "sample", days: sampleDays(new Date()) };

  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query: QUERY, variables: { login } }),
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 21_600 },
    });
    if (!response.ok) throw new Error(`GitHub responded with HTTP ${response.status}`);

    const json = (await response.json()) as CalendarResponse;
    const weeks = json.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
    if (!Array.isArray(weeks)) throw new Error("GitHub response has no contribution calendar");

    return { source: "live", days: fromCalendar(weeks) };
  } catch (error) {
    console.error("GitHub contributions:", error);
    return { source: "error" };
  }
}
