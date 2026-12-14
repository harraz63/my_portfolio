import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  CodeXml,
  Layers,
} from "lucide-react";
import { getProject, getProjects, projectSlugs } from "@/content/projects";
import type { ProjectMedia } from "@/content/projects";
import {
  BrowserScreen,
  PhoneScreens,
  TabbedScreens,
} from "@/components/ui/project-media";
import { StickerAllocation } from "@/components/ui/sticker-allocation";
import { Tags } from "@/components/ui/tags";
import { alternates, type Locale, localize } from "@/i18n/config";
import { getI18n } from "@/i18n/server";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

async function load({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { slug } = await params;
  const i18n = await getI18n();
  const project = getProject(i18n.locale, slug) ?? notFound();
  return { ...i18n, project };
}

export async function generateMetadata(
  props: PageProps<"/[lang]/projects/[slug]">,
): Promise<Metadata> {
  const { locale, project } = await load(props);
  return {
    title: project.title,
    description: project.summary,
    alternates: alternates(locale, `/projects/${project.slug}`),
  };
}

function Media({
  media,
  locale,
  labels,
}: {
  media: ProjectMedia;
  locale: Locale;
  labels: { enlarge: string; openFull: string; close: string; group: string };
}) {
  const shot = (
    image: Extract<ProjectMedia, { kind: "phones" }>["images"][number],
  ) => ({
    src: image.src,
    alt: image.alt[locale],
    width: image.width,
    height: image.height,
    label: image.label?.[locale],
  });
  switch (media.kind) {
    case "phones":
      return <PhoneScreens shots={media.images.map(shot)} labels={labels} />;
    case "tabs":
      return <TabbedScreens shots={media.images.map(shot)} labels={labels} />;
    case "browser":
      return (
        <BrowserScreen
          shot={shot(media.image)}
          url={media.url}
          labels={labels}
        />
      );
    case "sticker-allocation":
      return <StickerAllocation locale={locale} />;
  }
}

export default async function ProjectPage(
  props: PageProps<"/[lang]/projects/[slug]">,
) {
  const { locale, t, project } = await load(props);
  const projects = getProjects(locale);
  const index = projects.findIndex(({ slug }) => slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];
  const externalLinks = [
    ...(project.links ?? []),
    ...(project.repo ? [{ label: t.projects.source, href: project.repo }] : []),
  ];

  return (
    <article className="mx-auto max-w-[1100px] py-9 md:pb-20">
      <Link
        href={localize(locale, "/#projects")}
        className="inline-flex items-center gap-2 font-medium text-ink hover:underline"
      >
        <ArrowLeft size={18} aria-hidden className="rtl:-scale-x-100" />{" "}
        {t.projects.back}
      </Link>
      <div className="my-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="mb-3 text-[15px] font-semibold text-muted">
            {project.context}
          </p>
          <h1 className="text-4xl leading-[1.07] font-semibold tracking-tighter text-balance sm:text-[52px] rtl:leading-[1.3] rtl:tracking-normal">
            {project.title}
          </h1>
          <p className="my-5 text-lg leading-relaxed text-muted">
            {project.summary}
          </p>
          <Tags items={project.stack} />
          {externalLinks.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-x-6">
              {externalLinks.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline"
                >
                  {href === project.repo && (
                    <CodeXml size={19} className="text-accent" aria-hidden />
                  )}
                  {label}{" "}
                  <ArrowUpRight
                    size={19}
                    className="text-accent rtl:-scale-x-100"
                    aria-hidden
                  />
                </a>
              ))}
            </div>
          )}
        </div>
        <Media
          media={project.media}
          locale={locale}
          labels={{
            enlarge: t.projects.enlarge,
            openFull: t.projects.openFull,
            close: t.projects.close,
            group: t.projects.screenshots(project.title),
          }}
        />
      </div>
      <section className="rounded-2xl border border-line bg-panel p-5 md:p-8">
        <h2 className="flex items-center gap-3 text-2xl font-semibold tracking-tight">
          <Layers size={22} className="shrink-0 text-accent" aria-hidden />
          {project.flow.title}
        </h2>
        <p className="mt-2 mb-7 text-muted">{project.flow.description}</p>
        <ol className="flex flex-col gap-7 lg:flex-row lg:gap-10">
          {project.flow.steps.map(({ icon: Icon, name, detail }, step) => (
            <li
              key={name}
              className="relative flex flex-1 items-center gap-4 lg:flex-col lg:gap-3 lg:text-center"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                <Icon size={27} aria-hidden />
              </span>
              <div>
                <p className="font-semibold">{name}</p>
                <p className="mt-1 text-sm text-muted">{detail}</p>
              </div>
              {step < project.flow.steps.length - 1 && (
                <ArrowRight
                  size={18}
                  aria-hidden
                  className="absolute -bottom-[23px] start-[19px] rotate-90 text-accent lg:top-5 lg:-end-[29px] lg:start-auto lg:rotate-0 rtl:lg:rotate-180"
                />
              )}
            </li>
          ))}
        </ol>
      </section>
      {project.outcomes && project.outcomes.length > 0 && (
        <section className="mt-12 border-t border-line pt-8">
          <h2 className="text-2xl font-semibold tracking-tight">
            {t.projects.results}
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {project.outcomes.map((outcome) => (
              <li
                key={outcome}
                className="flex gap-3 rounded-xl border border-line bg-panel p-4 text-lg"
              >
                <CircleCheck
                  size={22}
                  className="mt-1 shrink-0 text-accent"
                  aria-hidden
                />
                {outcome}
              </li>
            ))}
          </ul>
        </section>
      )}
      {project.sections.map(({ heading, text }) => (
        <section key={heading} className="mt-12 border-t border-line pt-8">
          <h2 className="text-2xl font-semibold tracking-tight">{heading}</h2>
          <p className="mt-4 max-w-prose text-lg leading-relaxed whitespace-pre-line text-muted">
            {text}
          </p>
        </section>
      ))}
      <Link
        href={localize(locale, `/projects/${nextProject.slug}`)}
        className="mt-12 flex items-center justify-between gap-4 border-t border-line pt-7 font-medium hover:underline"
      >
        {t.projects.next} · {nextProject.title}{" "}
        <ArrowRight size={20} aria-hidden className="rtl:-scale-x-100" />
      </Link>
    </article>
  );
}
