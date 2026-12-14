import Link from "next/link";
import { getI18n } from "@/i18n/server";
import { localize } from "@/i18n/config";

export default async function NotFound() {
  const { locale, t } = await getI18n();
  return (
    <section className="py-24 text-center">
      <p className="font-mono text-6xl font-bold text-accent">404</p>
      <h1 className="mt-4 text-3xl font-semibold">{t.notFound.title}</h1>
      <p className="mt-3 text-muted">{t.notFound.text}</p>
      <Link
        href={localize(locale, "/")}
        className="action mt-8 bg-ink text-white hover:bg-[#38393a]"
      >
        {t.notFound.home}
      </Link>
    </section>
  );
}
