import type { MetadataRoute } from "next";
import { notes } from "@/content/notes";
import { projectSlugs } from "@/content/projects";
import { localize, siteUrl } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = process.env.BUILD_DATE;
  const bilingual = (path: string, priority: number) => ({
    url: siteUrl + path,
    lastModified,
    priority,
    alternates: {
      languages: {
        en: siteUrl + localize("en", path),
        ar: siteUrl + localize("ar", path),
      },
    },
  });

  return [
    bilingual("/", 1),
    { ...bilingual("/", 0.9), url: siteUrl + localize("ar", "/") },
    ...projectSlugs.flatMap((slug) => {
      const path = `/projects/${slug}`;
      return [
        bilingual(path, 0.8),
        { ...bilingual(path, 0.7), url: siteUrl + localize("ar", path) },
      ];
    }),
    ...notes.flatMap(({ slug, date }) => {
      const path = `/notes/${slug}`;
      const entry = { ...bilingual(path, 0.7), lastModified: date };
      return [entry, { ...entry, url: siteUrl + localize("ar", path) }];
    }),
  ];
}
