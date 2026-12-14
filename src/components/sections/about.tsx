import { Database, Monitor, Server } from "lucide-react";
import { getProfile } from "@/data/profile";
import { getI18n } from "@/i18n/server";

export async function About() {
  const { locale, t } = await getI18n();
  const requestPath = [
    { label: t.about.client, icon: Monitor },
    { label: t.about.api, icon: Server },
    { label: t.about.database, icon: Database },
  ];
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="grid items-center gap-10 border-t border-line py-12 md:grid-cols-[1.2fr_1fr] md:gap-16 lg:gap-24 lg:py-17"
    >
      <div>
        <h2
          id="about-heading"
          className="flex items-center gap-3 text-3xl font-semibold tracking-[-0.04em] lg:text-4xl rtl:tracking-normal"
        >
          <span
            aria-hidden
            className="font-mono text-2xl font-medium tracking-[-0.12em] text-accent"
          >
            {"//"}
          </span>
          {t.about.title}
        </h2>
        <p className="mt-5 text-pretty text-muted leading-relaxed lg:text-lg lg:leading-[1.75]">
          {getProfile(locale).about}
        </p>
      </div>
      <ol aria-label={t.about.flow} dir="ltr" className="flex justify-between">
        {requestPath.map(({ label, icon: Icon }) => (
          <li
            key={label}
            className="flex items-center not-first:grow not-first:before:mb-8 not-first:before:w-full not-first:before:border-t not-first:before:border-dashed not-first:before:border-accent/45"
          >
            <div className="grid shrink-0 justify-items-center gap-3 font-mono text-sm text-muted">
              <span className="grid size-17 place-items-center rounded-2xl border border-accent/25 bg-accent/5 text-accent lg:size-21">
                <Icon size={30} strokeWidth={1.6} aria-hidden />
              </span>
              {label}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
