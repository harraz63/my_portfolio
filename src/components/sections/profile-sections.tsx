import { BriefcaseBusiness, CodeXml, Layers } from "lucide-react";
import { education, experience, skills, tools } from "@/data/profile";
import { Section } from "@/components/ui/section";
import { Tags } from "@/components/ui/tags";

export function ProfileSections() {
  return (
    <>
      <Section id="languages-tools" title="Languages & Tools" icon={CodeXml}>
        <div className="space-y-6">
          {tools.map(({ area, items }) => (
            <div key={area}>
              <h3 className="mb-2 text-base font-semibold text-ink">{area}</h3>
              <Tags items={items} />
            </div>
          ))}
        </div>
      </Section>
      <Section id="skills" title="Skills" icon={Layers}>
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {skills.map(({ title, description }) => (
            <div key={title}>
              <h3 className="mb-2 font-semibold leading-snug text-ink">
                {title}
              </h3>
              <p className="text-base leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section id="experience" title="Experience" icon={BriefcaseBusiness}>
        {experience.map(
          ({ role, organization, period, arrangement, details }) => (
            <article key={organization} className="mb-9">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  {organization}
                </h3>
                <p className="text-sm tabular-nums">{period}</p>
              </div>
              <p className="mt-1 text-base font-medium">
                {role} · {arrangement}
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed marker:text-accent">
                {details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ),
        )}
        <h3 className="border-t border-line pt-7 text-xl font-semibold tracking-tight text-ink">
          Education & training
        </h3>
        {education.map(({ school, date, program, detail }) => (
          <div key={school} className="mt-5 text-base">
            <h4 className="font-semibold text-ink">{program}</h4>
            <p>
              {school} · {date}
            </p>
            <p className="mt-1">{detail}</p>
          </div>
        ))}
      </Section>
    </>
  );
}
