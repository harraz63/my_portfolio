import { ArrowUp, BriefcaseBusiness, CodeXml, Mail } from "lucide-react";
import { getProfile, profile } from "@/data/profile";
import { getI18n } from "@/i18n/server";

const links = [
  {
    label: "GitHub",
    href: `https://github.com/${profile.github}`,
    icon: CodeXml,
  },
  { label: "LinkedIn", href: profile.linkedin, icon: BriefcaseBusiness },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
];

export async function Footer() {
  const { locale, t } = await getI18n();
  const { name } = getProfile(locale);
  // Set in next.config.ts when the site is built.
  const updated = process.env.BUILD_DATE ?? "2026-12-14";

  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-6 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="font-semibold text-ink">
            © {updated.slice(0, 4)} {name}
          </p>
          <p>{t.footer.built}</p>
          <p>
            {t.footer.updated}:{" "}
            <time dateTime={updated}>
              {new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-GB", {
                dateStyle: "long",
              }).format(new Date(updated))}
            </time>
          </p>
        </div>
        <div className="flex items-center gap-2">
          {links.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              {...(href.startsWith("https://")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="grid size-11 place-items-center rounded-full border border-line hover:border-accent hover:text-ink"
            >
              <Icon size={19} aria-hidden />
            </a>
          ))}
          <a
            href="#top"
            className="ms-3 inline-flex min-h-11 items-center gap-2 font-medium hover:text-ink"
          >
            {t.footer.top} <ArrowUp size={16} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
