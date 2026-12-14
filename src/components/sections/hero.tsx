import { ArrowDown, Download, Mail, MapPin } from "lucide-react";
import { ServerStack } from "@/components/ui/server-stack";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="name"
      className="grid items-center gap-5 pt-8 pb-6 md:grid-cols-2 md:gap-0 md:py-14 lg:py-18"
    >
      <div>
        <p className="mb-4 flex items-center gap-3 font-mono text-sm font-medium uppercase tracking-[0.12em] text-muted lg:text-base">
          <span aria-hidden className="h-0.5 w-8 bg-accent" />
          Hello, I’m
        </p>
        <h1
          id="name"
          className="text-[min(12.5vw,5.6rem)] leading-[1.04] font-bold tracking-[-0.035em] md:text-[min(6.3vw,5.45rem)]"
        >
          {profile.name}
        </h1>
        <p className="hero-role mt-3 md:mt-5 font-mono text-[clamp(1.5rem,6vw,2.25rem)] leading-tight font-bold text-accent md:text-[min(3vw,2.25rem)]">
          <span aria-hidden="true">{profile.specialty}</span>
          <span>{profile.role}</span>
        </p>
        <p className="mt-4 max-w-[495px] text-[17px] leading-relaxed text-pretty text-muted md:mt-5 lg:text-xl [&_strong]:font-semibold [&_strong]:text-ink">
          I build backend systems that <strong>verify payments</strong>,{" "}
          <strong>track orders in real time</strong>, and{" "}
          <strong>prevent double bookings</strong>.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2.5 md:mt-8 md:gap-3">
          <a
            href="#projects"
            className="action bg-ink text-white hover:bg-[#38393a]"
          >
            View projects <ArrowDown size={18} aria-hidden />
          </a>
          <a
            href={profile.resume}
            download
            className="action border border-[#888985] hover:border-ink hover:bg-panel"
          >
            Download CV <Download size={17} aria-hidden />
          </a>
          <a
            href="#contact"
            className="hidden md:inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:underline lg:text-base xl:ml-2"
          >
            <Mail size={18} aria-hidden /> Get in touch
          </a>
        </div>
        <p className="mt-4 md:mt-6 flex items-center gap-4 text-sm font-medium text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={16} aria-hidden />
            {profile.location}
          </span>
          <span className="inline-flex items-center gap-2 border-l border-line pl-4">
            <span aria-hidden className="size-2 rounded-full bg-emerald-600" />
            {profile.availability}
          </span>
        </p>
      </div>
      <ServerStack />
    </section>
  );
}
