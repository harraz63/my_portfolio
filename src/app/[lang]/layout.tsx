import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource-variable/geist";
import "@fontsource-variable/noto-sans-arabic";
import "../globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { getProfile, profile } from "@/data/profile";
import {
  alternates,
  directionOf,
  locales,
  localize,
  siteUrl,
} from "@/i18n/config";
import { getI18n } from "@/i18n/server";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getI18n();
  const { name, role, aiFocus, intro } = getProfile(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${name} | ${role} · ${aiFocus}`,
      template: `%s | ${name}`,
    },
    description: intro.replaceAll("**", ""),
    alternates: alternates(locale, "/"),
    openGraph: {
      type: "website",
      siteName: name,
      locale: locale === "ar" ? "ar_EG" : "en_US",
    },
  };
}

// Follow the saved choice, or the system setting when there is none.
const themeScript =
  "try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch{}";

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, t } = await getI18n();
  const { name, role } = getProfile("en");
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    alternateName: getProfile("ar").name,
    jobTitle: role,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cairo",
      addressCountry: "EG",
    },
    worksFor: { "@type": "Organization", name: "Penta-K" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Tanta University" },
    knowsAbout: [
      "TypeScript",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "Redis",
      "Backend development",
      "AI-assisted software development",
    ],
    knowsLanguage: ["ar", "en"],
    sameAs: [`https://github.com/${profile.github}`, profile.linkedin],
  };

  return (
    <html lang={locale} dir={directionOf(locale)} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body id="top" className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-paper focus:p-4"
        >
          {t.skip}
        </a>
        <Header
          name={getProfile(locale).name}
          home={localize(locale, "/")}
          locale={locale}
          labels={t.nav}
        />
        <main id="main" className="wrap">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
