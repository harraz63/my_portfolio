import {
  Activity,
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  CodeXml,
  Download,
  Mail,
  Phone,
} from "lucide-react";
import { profile } from "@/data/profile";
import { Section } from "@/components/ui/section";
import { Contributions } from "@/components/ui/contributions";
import { CopyEmail } from "@/components/ui/copy-email";
import { ContactForm } from "./contact-form";

const github = `https://github.com/${profile.github}`;
const externalLink = { target: "_blank", rel: "noopener noreferrer" };
const contacts = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replaceAll(" ", "")}`,
    icon: Phone,
  },
  {
    label: "LinkedIn",
    value: profile.linkedin.replace("https://www.", "").replace(/\/$/, ""),
    href: profile.linkedin,
    icon: BriefcaseBusiness,
  },
  {
    label: "GitHub",
    value: `github.com/${profile.github}`,
    href: github,
    icon: CodeXml,
  },
];

export function ContactSections() {
  return (
    <>
      <Section id="github-stats" title="GitHub Activity" icon={Activity}>
        <Contributions />
        <a
          href={github}
          {...externalLink}
          className="inline-flex items-center gap-2 font-medium text-ink hover:underline"
        >
          View @{profile.github} on GitHub{" "}
          <ArrowUpRight aria-hidden size={18} />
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
            className="text-4xl font-semibold tracking-[-0.05em] lg:text-5xl"
          >
            Let’s build something<span className="text-accent">.</span>
          </h2>
          <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted lg:text-lg">
            {profile.contactIntro}
          </p>
          <ul className="mt-7 grid gap-3">
            {contacts.map(({ label, value, href, icon: Icon }) => (
              <li key={label} className="relative">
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
                      label === "Email" ? "min-w-0 grow pr-11" : "min-w-0 grow"
                    }
                  >
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="font-medium group-hover:underline">
                      {value}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-muted"
                    aria-hidden
                  />
                </a>
                {label === "Email" && <CopyEmail email={value} />}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-muted">{profile.languages}</p>
          <a
            href={profile.resume}
            download
            className="mt-4 inline-flex items-center gap-2 font-medium hover:underline"
          >
            Download CV <Download size={17} aria-hidden />
          </a>
        </div>
        <ContactForm recipient={profile.email} />
      </section>
      <div className="flex justify-end border-t border-line py-7">
        <a
          href="#top"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink"
        >
          Back to top <ArrowUp size={16} aria-hidden />
        </a>
      </div>
    </>
  );
}
