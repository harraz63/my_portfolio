import { Database, Download, Monitor, Server } from "lucide-react";
import { profile } from "@/data/profile";

const requestPath = [
  { label: "Client", icon: Monitor },
  { label: "API", icon: Server },
  { label: "Database", icon: Database },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="grid items-center gap-10 border-t border-line py-12 md:grid-cols-[1.2fr_1fr] md:gap-16 lg:gap-24 lg:py-17"
    >
      <div>
        <h2
          id="about-heading"
          className="flex items-center gap-3 text-3xl font-semibold tracking-[-0.04em] lg:text-4xl"
        >
          <span
            aria-hidden
            className="font-mono text-2xl font-medium tracking-[-0.12em] text-accent"
          >
            {"//"}
          </span>
          About me
        </h2>
        <p className="mt-5 text-pretty text-muted leading-relaxed lg:text-lg lg:leading-[1.75]">
          {profile.about}
        </p>
        <a
          href={profile.resume}
          download
          className="mt-5 inline-flex items-center gap-2 font-medium hover:underline"
        >
          Download CV <Download size={17} aria-hidden />
        </a>
      </div>
      <ol aria-label="Request flow" className="flex justify-between">
        {requestPath.map(({ label, icon: Icon }) => (
          <li
            key={label}
            className="flex items-center not-first:grow not-first:before:mb-8 not-first:before:w-full not-first:before:border-t not-first:before:border-dashed not-first:before:border-accent/45"
          >
            <div className="grid shrink-0 justify-items-center gap-3 font-mono text-sm text-muted">
              <span className="grid size-17 place-items-center rounded-2xl border border-accent/25 bg-accent/5 text-accent lg:size-21">
                <Icon size={30} strokeWidth={1.6} aria-hidden />
              </span>
              {label}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
