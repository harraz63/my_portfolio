import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { profile } from "@/data/profile";

const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name || "Portfolio"} | ${profile.role}`,
    template: `%s | ${profile.name || profile.role}`,
  },
  description: profile.intro,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch{}",
          }}
        />
      </head>
      <body id="top" className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-paper focus:p-4"
        >
          Skip to content
        </a>
        <Header name={profile.name} />
        <main id="main" className="wrap">
          {children}
        </main>
      </body>
    </html>
  );
}
