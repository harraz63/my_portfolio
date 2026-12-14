import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale } from "./config";
import { getDictionary } from "./dictionary";

/** The locale of the current route, readable from any Server Component. */
export async function getLocale() {
  const locale = await lang();
  if (!locale || !hasLocale(locale)) notFound();
  return locale;
}

export async function getI18n() {
  const locale = await getLocale();
  return { locale, t: getDictionary(locale) };
}
