import {
  BriefcaseBusiness,
  CodeXml,
  GraduationCap,
  Layers,
} from "lucide-react";
import {
  getEducation,
  getExperience,
  getSkills,
  getTools,
} from "@/data/profile";
import { getI18n } from "@/i18n/server";
import { Section } from "@/components/ui/section";
import { Tags } from "@/components/ui/tags";

export async function ProfileSections() {
  const { locale, t } = await getI18n();
  return (
    <>
      <Section
        id="experience"
        title={t.sections.experience}
        icon={BriefcaseBusiness}
      >
        {getExperience(locale).map(
          ({ role, organization, period, arrangement, details }) => (
            <article key={organization} className="not-last:mb-9">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  {organization}
                </h3>
                <p className="text-sm tabular-nums">{period}</p>
              </div>
              <p className="mt-1 text-base font-medium">
                {role} · {arrangement}
              </p>
              <ul className="mt-3 list-disc space-y-2 ps-5 text-base leading-relaxed marker:text-accent">
                {details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ),
        )}
      </Section>
      <Section id="skills" title={t.sections.skills} icon={Layers}>
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {getSkills(locale).map(({ title, description }) => (
            <div key={title}>
              <h3 className="mb-2 font-semibold leading-snug text-ink">
                {title}
              </h3>
              <p className="text-base leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section id="languages-tools" title={t.sections.stack} icon={CodeXml}>
        <div className="space-y-6">
          {getTools(locale).map(({ area, items }) => (
            <div key={area}>
              <h3 className="mb-2 text-base font-semibold text-ink">{area}</h3>
              <Tags items={items} />
            </div>
          ))}
        </div>
      </Section>
      <Section id="education" title={t.sections.education} icon={GraduationCap}>
        {getEducation(locale).map(({ school, date, program, detail }) => (
          <div key={school} className="not-first:mt-5 text-base">
            <h3 className="font-semibold text-ink">{program}</h3>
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
