import { profile } from "@/data/profile";

const colors = ["#e7e6e1", "#ffd7bd", "#ffa76b", "#fa571c", "#ae3306"];

async function getCalendar() {
  try {
    const response = await fetch(
      `https://github.com/users/${profile.github}/contributions`,
      { next: { revalidate: 86400 }, signal: AbortSignal.timeout(5000) },
    );
    if (!response.ok) return null;

    // GitHub's public calendar renders one row per weekday, not per week.
    const html = await response.text();
    const total = html.match(
      /([\d,]+)\s+contributions?\s+in the last year/i,
    )?.[1];
    const cells = html.matchAll(
      /data-date="([\d-]+)"[^>]*data-level="([0-4])"/g,
    );
    const days = Array.from(cells, ([, date, level]) => ({
      date,
      level: Number(level),
    })).sort((a, b) => a.date.localeCompare(b.date));
    if (!total || days.length < 365 || days.length > 371) return null;
    return { total, days };
  } catch {
    // The profile link remains available when GitHub is unreachable.
    return null;
  }
}

export async function Contributions() {
  const calendar = await getCalendar();
  if (!calendar) return null;

  const { total, days } = calendar;
  return (
    <figure className="mb-5">
      <figcaption className="mb-4 font-medium text-ink">
        {total} contributions in the last year
      </figcaption>
      <div
        aria-hidden="true"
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
      <div className="mt-2 flex justify-between text-sm tabular-nums">
        <time dateTime={days[0].date}>{days[0].date}</time>
        <time dateTime={days[days.length - 1].date}>
          {days[days.length - 1].date}
        </time>
      </div>
    </figure>
  );
}
