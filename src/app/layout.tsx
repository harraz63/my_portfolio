import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: {
    default: `${profile.name || "Portfolio"} | ${profile.role}`,
    template: `%s | ${profile.name || profile.role}`,
  },
  description: profile.intro,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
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
