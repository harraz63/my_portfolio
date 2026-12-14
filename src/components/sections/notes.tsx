import Link from "next/link";
import { ArrowRight, NotebookPen } from "lucide-react";
import { notes } from "@/content/notes";
import { Section } from "@/components/ui/section";
import { getI18n } from "@/i18n/server";

export async function Notes() {
  const { locale, t } = await getI18n();
  return (
    <Section id="notes" title={t.sections.notes} icon={NotebookPen}>
      <p className="mb-6">{t.sections.notesIntro}</p>
      <ul className="grid gap-4">
        {notes.map(({ slug, title, summary, minutes }) => (
          <li key={slug}>
            <Link
              href={`/notes/${slug}`}
              hrefLang={locale === "en" ? undefined : "en"}
              className="group block rounded-xl border border-line bg-panel p-5 hover:border-accent/60 md:p-6"
            >
              <h3
                lang="en"
                dir="ltr"
                className="text-start font-semibold text-ink group-hover:underline rtl:text-end"
              >
                {title}
              </h3>
              <p lang="en" dir="ltr" className="mt-2 text-base rtl:text-end">
                {summary}
              </p>
              <p className="mt-3 flex items-center gap-2 text-sm font-medium text-ink">
                {t.sections.readNote}
                {t.sections.englishOnly && (
                  <span className="text-muted">({t.sections.englishOnly})</span>
                )}
                <span className="text-muted">
                  · {t.sections.minutes(minutes)}
                </span>
                <ArrowRight
                  size={17}
                  className="text-accent rtl:-scale-x-100"
                  aria-hidden
                />
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
