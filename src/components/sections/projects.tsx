import { FolderOpen } from "lucide-react";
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
        {projects.map(({ slug, title, context, summary, stack }) => (
          <article
            key={slug}
            className="flex flex-col gap-3 rounded-xl border border-line bg-panel p-5 md:p-7"
          >
            <div>
              <p className="text-sm font-medium text-muted">{context}</p>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                {title}
              </h3>
            </div>
            <p className="max-w-prose grow leading-relaxed text-muted">
              {summary}
            </p>
            <Tags items={stack} />
          </article>
        ))}
      </div>
    </section>
  );
}
