import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getNote, notes } from "@/content/notes";
import { getProject } from "@/content/projects";
import { profile } from "@/data/profile";
import { alternates, localize, siteUrl } from "@/i18n/config";
import { getI18n } from "@/i18n/server";

export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug }));
}

async function load({ params }: PageProps<"/[lang]/notes/[slug]">) {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const note = getNote(locale, slug) ?? notFound();
  return { note, locale, t };
}

export async function generateMetadata(
  props: PageProps<"/[lang]/notes/[slug]">,
): Promise<Metadata> {
  const { note, locale } = await load(props);
  return {
    title: note.title,
    description: note.summary,
    alternates: alternates(locale, `/notes/${note.slug}`),
    openGraph: {
      type: "article",
      publishedTime: note.date,
      authors: [profile.name],
    },
  };
}

export default async function NotePage(
  props: PageProps<"/[lang]/notes/[slug]">,
) {
  const { note, locale, t } = await load(props);
  const project = getProject(locale, note.project);
  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: note.title,
    description: note.summary,
    datePublished: note.date,
    author: { "@type": "Person", name: profile.name, url: siteUrl },
    inLanguage: locale,
    url: siteUrl + localize(locale, `/notes/${note.slug}`),
  };

  return (
    <article className="mx-auto max-w-[720px] py-9 md:pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(article).replace(/</g, "\\u003c"),
        }}
      />
      <Link
        href={localize(locale, "/#notes")}
        className="inline-flex items-center gap-2 font-medium text-ink hover:underline"
      >
        <ArrowLeft size={18} className="rtl:-scale-x-100" aria-hidden />{" "}
        {t.notes.back}
      </Link>
      <header className="my-10">
        <p className="mb-3 text-[15px] font-semibold text-muted">
          <time dateTime={note.date}>
            {new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-GB", {
              dateStyle: "long",
              timeZone: "UTC",
            }).format(new Date(note.date))}
          </time>{" "}
          · {t.sections.minutes(note.minutes)}
        </p>
        <h1 className="text-4xl leading-[1.1] font-semibold tracking-tighter text-balance rtl:leading-snug rtl:tracking-normal sm:text-5xl">
          {note.title}
        </h1>
        <p className="mt-5 text-xl leading-relaxed text-muted">
          {note.summary}
        </p>
      </header>
      <div className="text-lg leading-relaxed text-muted">
        {note.body.map((block, index) => {
          switch (block.type) {
            case "h2":
              return (
                <h2
                  key={index}
                  className="mt-10 mb-3 text-2xl font-semibold tracking-tight text-ink rtl:tracking-normal"
                >
                  {block.text}
                </h2>
              );
            case "code":
              return (
                <pre
                  dir="ltr"
                  key={index}
                  className="my-6 overflow-x-auto rounded-xl border border-line bg-panel p-5 font-mono text-[15px] leading-relaxed text-ink"
                >
                  <code data-language={block.language}>{block.text}</code>
                </pre>
              );
            default:
              return (
                <p key={index} className="my-4 text-pretty">
                  {block.text}
                </p>
              );
          }
        })}
      </div>
      {project && (
        <Link
          href={localize(locale, `/projects/${project.slug}`)}
          className="mt-12 flex items-center justify-between gap-4 border-t border-line pt-7 font-medium hover:underline"
        >
          {t.projects.view} · {project.title}
          <ArrowRight size={20} className="rtl:-scale-x-100" aria-hidden />
        </Link>
      )}
    </article>
  );
}
