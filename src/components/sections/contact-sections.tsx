import {
  Activity,
  ArrowUpRight,
  BriefcaseBusiness,
  CodeXml,
  Download,
  Mail,
  Phone,
} from "lucide-react";
import { getProfile, profile } from "@/data/profile";
import { getI18n } from "@/i18n/server";
import { Section } from "@/components/ui/section";
import { Contributions } from "@/components/ui/contributions";
import { CopyEmail } from "@/components/ui/copy-email";
import { ContactForm } from "./contact-form";

const github = `https://github.com/${profile.github}`;
const externalLink = { target: "_blank", rel: "noopener noreferrer" };
const contactLinks = [
  {
    key: "email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    key: "phone",
    value: profile.phone,
    href: `tel:${profile.phone.replaceAll(" ", "")}`,
    icon: Phone,
  },
  {
    key: "linkedin",
    value: profile.linkedin.replace("https://www.", "").replace(/\/$/, ""),
    href: profile.linkedin,
    icon: BriefcaseBusiness,
  },
  {
    key: "github",
    value: `github.com/${profile.github}`,
    href: github,
    icon: CodeXml,
  },
] as const;

export async function ContactSections() {
  const { locale, t } = await getI18n();
  const { contactIntro, languages } = getProfile(locale);
  return (
    <>
      <Section id="github-stats" title={t.sections.github} icon={Activity}>
        <Contributions caption={(total) => t.sections.contributions(total)} />
        <a
          href={github}
          {...externalLink}
          className="inline-flex items-center gap-2 font-medium text-ink hover:underline"
        >
          {t.sections.viewGithub(profile.github)}{" "}
          <ArrowUpRight aria-hidden size={18} className="rtl:-scale-x-100" />
        </a>
      </Section>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="grid items-start gap-8 border-t border-line py-12 md:grid-cols-[1fr_1.15fr] lg:gap-18 lg:py-18"
      >
        <div>
          <h2
            id="contact-heading"
            className="text-4xl font-semibold tracking-[-0.05em] lg:text-5xl rtl:tracking-normal"
          >
            {t.contact.heading}
            <span className="text-accent">.</span>
          </h2>
          <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted lg:text-lg">
            {contactIntro}
          </p>
          <ul className="mt-7 grid gap-3">
            {contactLinks.map(({ key, value, href, icon: Icon }) => (
              <li key={key} className="relative">
                <a
                  href={href}
                  {...(href.startsWith("https://") ? externalLink : {})}
                  className="group flex items-center gap-3 rounded-xl border border-line bg-panel px-4 py-3 hover:border-accent"
                >
                  <Icon
                    size={21}
                    className="shrink-0 text-accent"
                    aria-hidden
                  />
                  <span
                    className={
                      key === "email" ? "min-w-0 grow pe-11" : "min-w-0 grow"
                    }
                  >
                    <span className="block text-sm text-muted">
                      {t.contact[key]}
                    </span>
                    <span
                      dir="ltr"
                      className="font-medium group-hover:underline"
                    >
                      {value}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-muted rtl:-scale-x-100"
                    aria-hidden
                  />
                </a>
                {key === "email" && (
                  <CopyEmail
                    email={value}
                    labels={{
                      copy: t.contact.copy,
                      copied: t.contact.copied,
                      failed: t.contact.copyFailed,
                    }}
                  />
                )}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-muted">{languages}</p>
          <a
            href={profile.resume}
            download
            className="mt-4 inline-flex items-center gap-2 font-medium hover:underline"
          >
            {t.contact.downloadCv} <Download size={17} aria-hidden />
          </a>
        </div>
        <ContactForm recipient={profile.email} labels={t.contact.form} />
      </section>
    </>
  );
}
