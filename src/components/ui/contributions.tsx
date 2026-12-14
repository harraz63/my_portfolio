import { profile } from "@/data/profile";

const colors = ["#e7e6e1", "#ffd7bd", "#ffa76b", "#fa571c", "#ae3306"];
const levels = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
];

type Calendar = { total: string; days: { date: string; level: number }[] };

/** The official API, used when GITHUB_TOKEN is set (no scopes needed). */
async function fromApi(token: string): Promise<Calendar | null> {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: `query($login: String!) {
        user(login: $login) {
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks { contributionDays { date contributionLevel } }
            }
          }
        }
      }`,
      variables: { login: profile.github },
    }),
    next: { revalidate: 86400 },
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) return null;
  const { data } = await response.json();
  const calendar = data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar) return null;
  const days = calendar.weeks.flatMap(
    (week: {
      contributionDays: { date: string; contributionLevel: string }[];
    }) =>
      week.contributionDays.map(({ date, contributionLevel }) => ({
        date,
        level: Math.max(0, levels.indexOf(contributionLevel)),
      })),
  );
  return {
    total: calendar.totalContributions.toLocaleString("en-US"),
    days,
  };
}

/** Fallback: GitHub's public calendar markup, which may change without notice. */
async function fromPage(): Promise<Calendar | null> {
  const response = await fetch(
    `https://github.com/users/${profile.github}/contributions`,
    { next: { revalidate: 86400 }, signal: AbortSignal.timeout(5000) },
  );
  if (!response.ok) return null;

  // The public calendar renders one row per weekday, not per week.
  const html = await response.text();
  const total = html.match(
    /([\d,]+)\s+contributions?\s+in the last year/i,
  )?.[1];
  const cells = html.matchAll(/data-date="([\d-]+)"[^>]*data-level="([0-4])"/g);
  const days = Array.from(cells, ([, date, level]) => ({
    date,
    level: Number(level),
  })).sort((a, b) => a.date.localeCompare(b.date));
  return total ? { total, days } : null;
}

async function getCalendar() {
  try {
    const token = process.env.GITHUB_TOKEN;
    const calendar = (token && (await fromApi(token))) || (await fromPage());
    if (!calendar) return null;
    const count = calendar.days.length;
    return count >= 365 && count <= 371 ? calendar : null;
  } catch {
    // The profile link remains available when GitHub is unreachable.
    return null;
  }
}

export async function Contributions({
  caption,
}: {
  caption: (total: string) => string;
}) {
  const calendar = await getCalendar();
  if (!calendar) return null;

  const { total, days } = calendar;
  return (
    <figure className="mb-5">
      <figcaption className="mb-4 font-medium text-ink">
        {caption(total)}
      </figcaption>
      <div
        aria-hidden="true"
        dir="ltr"
        className="grid grid-flow-col grid-rows-7 gap-[1px] sm:gap-[3px]"
      >
        {days.map(({ date, level }) => (
          <span
            key={date}
            className="aspect-square rounded-[2px]"
            style={{ backgroundColor: colors[level] }}
          />
        ))}
      </div>
      <div dir="ltr" className="mt-2 flex justify-between text-sm tabular-nums">
        <time dateTime={days[0].date}>{days[0].date}</time>
        <time dateTime={days[days.length - 1].date}>
          {days[days.length - 1].date}
        </time>
      </div>
    </figure>
  );
}
