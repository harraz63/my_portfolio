import Link from "next/link";
import { ArrowRight, NotebookPen } from "lucide-react";
import { localize } from "@/i18n/config";
import { getNotes } from "@/content/notes";
import { Section } from "@/components/ui/section";
import { getI18n } from "@/i18n/server";

export async function Notes() {
  const { locale, t } = await getI18n();
  return (
    <Section id="notes" title={t.sections.notes} icon={NotebookPen}>
      <p className="mb-6">{t.sections.notesIntro}</p>
      <ul className="grid gap-4">
        {getNotes(locale).map(({ slug, title, summary, minutes }) => (
          <li key={slug}>
            <Link
              href={localize(locale, `/notes/${slug}`)}
              className="group block rounded-xl border border-line bg-panel p-5 hover:border-accent/60 md:p-6"
            >
              <h3 className="text-start font-semibold text-ink group-hover:underline">
                {title}
              </h3>
              <p className="mt-2 text-base">{summary}</p>
              <p className="mt-3 flex items-center gap-2 text-sm font-medium text-ink">
                {t.sections.readNote}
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
