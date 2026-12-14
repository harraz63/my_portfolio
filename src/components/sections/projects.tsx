import Link from "next/link";
import { ArrowRight, ArrowUpRight, FolderOpen } from "lucide-react";
import { getProjects } from "@/content/projects";
import { Tags } from "@/components/ui/tags";
import { localize } from "@/i18n/config";
import { getI18n } from "@/i18n/server";

export async function Projects() {
  const { locale, t } = await getI18n();
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-line py-10"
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
        {t.projects.title}
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        {getProjects(locale).map(
          ({
            slug,
            title,
            context,
            highlight,
            stack,
            links,
            icon: Icon,
            iconStyle,
          }) => (
            <article
              key={slug}
              className="project-card flex flex-col gap-3 hover:border-accent/60 hover:shadow-lg hover:shadow-black/5 md:gap-4 rounded-xl border border-line bg-panel px-5 pt-5 pb-3.5 md:px-7 md:pt-6"
            >
              <div className="grid grid-cols-[52px_1fr] items-center gap-x-2.5 md:gap-x-4">
                <span
                  className="row-span-2 grid size-[52px] place-items-center rounded-2xl"
                  style={iconStyle}
                >
                  <Icon size={27} strokeWidth={1.8} aria-hidden />
                </span>
                <p className="text-sm font-medium text-muted">{context}</p>
                <h3 className="text-[21px] leading-tight md:text-2xl font-semibold tracking-tight">
                  {title}
                </h3>
              </div>
              <p className="max-w-prose text-pretty leading-relaxed text-muted">
                {highlight}
              </p>
              <div className="mb-0.5 [&_ul]:gap-1.5 [&_li]:bg-paper [&_li]:px-2 [&_li]:py-1 [&_li]:text-[13px]">
                <Tags items={stack} />
              </div>
              <footer className="mt-auto flex flex-wrap gap-x-5 border-t border-line font-semibold">
                <Link
                  href={localize(locale, `/projects/${slug}`)}
                  aria-label={t.projects.viewLabel(title)}
                  className="me-auto flex min-h-12 w-full items-center gap-1.5 pt-3.5 text-[15px] hover:underline min-[1151px]:w-auto"
                >
                  {t.projects.view}
                  <ArrowRight
                    size={19}
                    className="text-accent rtl:-scale-x-100"
                    aria-hidden
                  />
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
                    <ArrowUpRight
                      size={16}
                      className="text-accent rtl:-scale-x-100"
                      aria-hidden
                    />
                  </a>
                ))}
              </footer>
            </article>
          ),
        )}
      </div>
    </section>
  );
}
