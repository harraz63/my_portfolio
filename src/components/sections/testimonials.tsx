import { Quote } from "lucide-react";
import { testimonials } from "@/data/profile";
import { Section } from "@/components/ui/section";
import { getI18n } from "@/i18n/server";

export async function Testimonials() {
  if (testimonials.length === 0) return null;
  const { locale, t } = await getI18n();
  return (
    <Section id="testimonials" title={t.sections.testimonials} icon={Quote}>
      <div className="grid gap-5">
        {testimonials.map(({ quote, name, title }) => (
          <figure
            key={name}
            className="rounded-xl border border-line bg-panel p-5 md:p-6"
          >
            <blockquote className="text-pretty text-ink">
              <p>“{quote[locale]}”</p>
            </blockquote>
            <figcaption className="mt-4 text-base">
              <span className="font-semibold text-ink">{name}</span>
              <span> · {title[locale]}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
