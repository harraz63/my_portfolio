import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type SectionProps = {
  id: string;
  title: string;
  icon: LucideIcon;
  children: ReactNode;
};

export function Section({ id, title, icon: Icon, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="grid gap-5 border-t border-line py-9 md:grid-cols-[36%_1fr] md:items-baseline md:gap-10 md:py-12"
    >
      <h2
        id={`${id}-heading`}
        className="flex items-center gap-3 text-2xl font-semibold tracking-[-0.035em] lg:text-[1.7rem]"
      >
        <Icon
          aria-hidden
          strokeWidth={1.7}
          className="size-6 shrink-0 text-accent"
        />
        {title}
      </h2>
      <div className="min-w-0 leading-relaxed text-muted lg:text-lg">
        {children}
      </div>
    </section>
  );
}
