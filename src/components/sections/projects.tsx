import Link from "next/link";
import { ArrowRight, ArrowUpRight, FolderOpen } from "lucide-react";
import { projects } from "@/content/projects";
import { Tags } from "@/components/ui/tags";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-line py-10 md:py-14"
    >
      <h2
        id="projects-heading"
        className="mb-7 flex items-center gap-3 text-2xl font-semibold tracking-tight lg:text-[1.7rem]"
      >
        <FolderOpen
          size={24}
          strokeWidth={1.7}
          className="text-accent"
          aria-hidden
        />
        Projects
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map(({ slug, title, context, summary, stack, links }) => (
          <article
            key={slug}
            className="flex flex-col gap-3 rounded-xl border border-line bg-panel px-5 pt-5 pb-3.5 md:px-7 md:pt-7"
          >
            <div>
              <p className="text-sm font-medium text-muted">{context}</p>
              <h3 className="mt-1 text-[26px] leading-8 font-semibold tracking-tight">
                {title}
              </h3>
            </div>
            <p className="max-w-prose leading-relaxed text-muted">
              {summary}
            </p>
            <div className="mb-2">
              <Tags items={stack} />
            </div>
            <footer className="mt-auto flex flex-wrap gap-x-5 border-t border-line font-semibold">
              <Link
                href={`/projects/${slug}`}
                aria-label={`View project: ${title}`}
                className="mr-auto flex min-h-12 w-full items-center gap-1.5 pt-3.5 text-[15px] hover:underline min-[1151px]:w-auto"
              >
                View project
                <ArrowRight size={19} className="text-accent" aria-hidden />
              </Link>
              {links?.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center gap-1.5 text-sm hover:underline min-[1151px]:pt-3.5"
                >
                  {label}
                  <ArrowUpRight size={16} className="text-accent" aria-hidden />
                </a>
              ))}
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
