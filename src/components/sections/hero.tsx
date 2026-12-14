import { ArrowDown, Download, Mail, MapPin, Sparkles } from "lucide-react";
import { ServerStack } from "@/components/ui/server-stack";
import { getProfile } from "@/data/profile";
import { getI18n } from "@/i18n/server";

/** Renders text with **emphasized** parts. */
function Emphasis({ text }: { text: string }) {
  return text
    .split("**")
    .map((part, index) =>
      index % 2 ? <strong key={index}>{part}</strong> : part,
    );
}

export async function Hero() {
  const { locale, t } = await getI18n();
  const profile = getProfile(locale);
  return (
    <section
      id="hero"
      aria-labelledby="name"
      className="grid items-center gap-5 pt-8 pb-6 md:grid-cols-2 md:gap-0 md:py-14 lg:py-18"
    >
      <div>
        <p className="mb-4 flex items-center gap-3 font-mono text-sm font-medium uppercase tracking-[0.12em] text-muted lg:text-base rtl:font-sans rtl:tracking-normal">
          <span aria-hidden className="h-0.5 w-8 bg-accent" />
          {t.hero.greeting}
        </p>
        <h1
          id="name"
          className="text-[min(12.5vw,5.6rem)] leading-[1.04] font-bold tracking-[-0.035em] md:text-[min(6.3vw,5.45rem)] rtl:leading-[1.25] rtl:tracking-normal"
        >
          {profile.name}
        </h1>
        <p className="hero-role mt-3 md:mt-5 font-mono text-[clamp(1.5rem,6vw,2.25rem)] leading-tight font-bold text-accent md:text-[min(3vw,2.25rem)]">
          <span aria-hidden="true">{profile.specialty}</span>
          <span>{profile.role}</span>
        </p>
        <p className="mt-2 flex items-center gap-2 font-mono text-[15px] font-medium text-muted md:text-lg rtl:font-sans">
          <Sparkles size={18} className="shrink-0 text-accent" aria-hidden />
          {profile.aiFocus}
        </p>
        <p className="mt-4 max-w-[495px] text-[17px] leading-relaxed text-pretty text-muted md:mt-5 lg:text-xl [&_strong]:font-semibold [&_strong]:text-ink">
          <Emphasis text={profile.intro} />
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2.5 md:mt-8 md:gap-3">
          <a
            href="#projects"
            className="action bg-ink text-white hover:bg-[#38393a]"
          >
            {t.hero.viewProjects} <ArrowDown size={18} aria-hidden />
          </a>
          <a
            href={profile.resume}
            download
            className="action border border-[#888985] hover:border-ink hover:bg-panel"
          >
            {t.hero.downloadCv} <Download size={17} aria-hidden />
          </a>
          <a
            href="#contact"
            className="hidden md:inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:underline lg:text-base xl:ms-2"
          >
            <Mail size={18} aria-hidden /> {t.hero.getInTouch}
          </a>
        </div>
        <p className="mt-4 md:mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={16} aria-hidden />
            {profile.location}
          </span>
          <span className="inline-flex items-center gap-2 border-s border-line ps-4">
            <span aria-hidden className="size-2 rounded-full bg-emerald-600" />
            {profile.availability}
          </span>
        </p>
      </div>
      <ServerStack />
    </section>
  );
}
