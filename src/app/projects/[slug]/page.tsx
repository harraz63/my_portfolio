import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { projects } from "@/content/projects";
import { MabeetGallery } from "@/components/ui/mabeet-gallery";
import { Tags } from "@/components/ui/tags";

export const dynamicParams = false;

const call99Screens = [
  {
    name: "home",
    alt: "Call99 service search and categories",
    width: 642,
    height: 1440,
  },
  {
    name: "map",
    alt: "Call99 map of nearby service providers",
    width: 642,
    height: 1440,
  },
  {
    name: "dashboard",
    alt: "Call99 provider earnings dashboard",
    width: 600,
    height: 1300,
  },
];

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const project = await getProject(props);
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage(
  props: PageProps<"/projects/[slug]">,
) {
  const project = await getProject(props);
  const nextProject =
    projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="mx-auto max-w-[1100px] py-9 md:pb-20">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 font-medium text-ink hover:underline"
      >
        <ArrowLeft size={18} aria-hidden /> Back to projects
      </Link>
      <div className="my-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="mb-3 text-[15px] font-semibold text-muted">
            {project.context}
          </p>
          <h1 className="text-4xl leading-[1.07] font-semibold tracking-tighter text-balance sm:text-[52px]">
            {project.title}
          </h1>
          <p className="my-5 text-lg leading-relaxed text-muted">
            {project.summary}
          </p>
          <Tags items={project.stack} />
          {project.links && (
            <div className="mt-5 flex flex-wrap gap-x-6">
              {project.links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline"
                >
                  {label}{" "}
                  <ArrowUpRight size={19} className="text-accent" aria-hidden />
                </a>
              ))}
            </div>
          )}
        </div>
        {project.slug === "call99" ? (
          <figure className="flex items-center justify-center gap-2 rounded-2xl border border-line bg-panel p-3 shadow-xl shadow-black/5 sm:gap-4 sm:p-5">
            {call99Screens.map(({ name, alt, width, height }) => (
              <a
                key={name}
                href={`/call99-${name}.webp`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enlarge ${alt}`}
                className="min-w-0 flex-1 overflow-hidden rounded-xl shadow-md ring-1 ring-line hover:ring-accent sm:rounded-2xl"
              >
                <Image
                  src={`/call99-${name}.webp`}
                  alt={alt}
                  width={width}
                  height={height}
                  sizes="(min-width: 1024px) 160px, 27vw"
                  loading="eager"
                />
              </a>
            ))}
          </figure>
        ) : project.slug === "mabeet" ? (
          <MabeetGallery />
        ) : project.slug === "kfs-edu" ? (
          <figure className="overflow-hidden rounded-2xl border border-line bg-panel shadow-xl shadow-black/5">
            <figcaption className="relative py-3 text-center font-mono text-xs text-muted">
              <span aria-hidden className="absolute left-4 tracking-widest">
                •••
              </span>
              kfs-edu.penta-k.com
            </figcaption>
            <Image
              src="/kfs-edu.png"
              alt="Arabic course and exam dashboard on the Kafr El Sheikh education platform"
              width={1536}
              height={790}
              sizes="(min-width: 1024px) 530px, 88vw"
              loading="eager"
            />
          </figure>
        ) : (
          <div
            aria-hidden
            className="hidden min-h-64 place-items-center rounded-2xl lg:grid"
            style={project.iconStyle}
          >
            <project.icon size={108} strokeWidth={1.25} />
          </div>
        )}
      </div>
      <section className="rounded-2xl border border-line bg-panel p-5 md:p-8">
        <h2 className="flex items-center gap-3 text-2xl font-semibold tracking-tight">
          <Layers size={22} className="shrink-0 text-accent" aria-hidden />
          {project.flow.title}
        </h2>
        <p className="mt-2 mb-7 text-muted">{project.flow.description}</p>
        <ol className="flex flex-col gap-7 lg:flex-row lg:gap-10">
          {project.flow.steps.map(({ icon: Icon, name, detail }, index) => (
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
              {index < project.flow.steps.length - 1 && (
                <ArrowRight
                  size={18}
                  aria-hidden
                  className="absolute -bottom-[23px] left-[19px] rotate-90 text-accent lg:top-5 lg:-right-[29px] lg:left-auto lg:rotate-0"
                />
              )}
            </li>
          ))}
        </ol>
      </section>
      {project.sections.map(({ heading, text }) => (
        <section key={heading} className="mt-12 border-t border-line pt-8">
          <h2 className="text-2xl font-semibold tracking-tight">{heading}</h2>
          <p className="mt-4 max-w-prose text-lg leading-relaxed whitespace-pre-line text-muted">
            {text}
          </p>
        </section>
      ))}
      <Link
        href={`/projects/${nextProject.slug}`}
        className="mt-12 flex items-center justify-between gap-4 border-t border-line pt-7 font-medium hover:underline"
      >
        Next project · {nextProject.title} <ArrowRight size={20} aria-hidden />
      </Link>
    </article>
  );
}
