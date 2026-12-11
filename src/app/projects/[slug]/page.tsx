import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/content/projects";
import { Tags } from "@/components/ui/tags";

export const dynamicParams = false;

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
    <article className="mx-auto max-w-3xl py-16 md:py-24">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 font-medium text-ink hover:underline"
      >
        <ArrowLeft size={18} aria-hidden /> Back to projects
      </Link>
      <p className="mt-14 mb-3 text-base font-medium text-muted">
        {project.context}
      </p>
      <h1 className="text-5xl font-semibold tracking-tighter text-balance md:text-7xl">
        {project.title}
      </h1>
      <p className="mt-6 text-xl leading-relaxed text-muted">
        {project.summary}
      </p>
      <div className="mt-6">
        <Tags items={project.stack} />
      </div>
      {project.sections.map(({ heading, text }) => (
        <section key={heading} className="mt-12 border-t border-line pt-8">
          <h2 className="text-2xl font-semibold tracking-tight">{heading}</h2>
          <p className="mt-4 text-lg leading-relaxed whitespace-pre-line text-muted">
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
