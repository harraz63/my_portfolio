"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  ArrowUpRight,
  Languages,
  Menu,
  Moon,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { type Locale, localize, stripLocale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

const navigation = [
  ["about", "about"],
  ["projects", "projects"],
  ["experience", "experience"],
  ["skills", "skills"],
  ["notes", "notes"],
  ["github-stats", "github"],
] as const;

type HeaderProps = {
  name: string;
  home: string;
  locale: Locale;
  labels: Dictionary["nav"];
};

export function Header({ name, home, locale, labels }: HeaderProps) {
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = stripLocale(usePathname());
  const otherLocale: Locale = locale === "ar" ? "en" : "ar";
  const homeHash = home === "/" ? "/#" : `${home}#`;
  const progress = useRef<HTMLDivElement>(null);
  const [sectionId, setSectionId] = useState("");
  const active = pathname.startsWith("/projects/")
    ? "projects"
    : pathname.startsWith("/notes/")
      ? "notes"
      : sectionId === "languages-tools" || sectionId === "education"
        ? "skills"
        : sectionId;
  const languageHref =
    localize(otherLocale, pathname) +
    (pathname === "/" && sectionId && sectionId !== "hero"
      ? "#" + sectionId
      : "");

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll("main > section[id]"),
    );
    function update() {
      const range = document.documentElement.scrollHeight - innerHeight;
      const fraction =
        range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
      const current =
        fraction >= 0.999
          ? "contact"
          : sections
              .filter((section) => section.getBoundingClientRect().top <= 110)
              .at(-1)?.id;
      if (progress.current)
        progress.current.style.transform = "scaleX(" + fraction + ")";
      setSectionId(current ?? "");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname, locale]);

  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // The theme still works when storage is blocked.
    }
  }

  function followLink(event: MouseEvent<HTMLAnchorElement>) {
    setExpanded(false);
    // A pointer click can otherwise retain a previous keyboard focus ring.
    if (event.detail > 0) event.currentTarget.blur();
  }

  return (
    <header
      className="sticky top-0 z-10 border-b border-line bg-paper"
      onKeyDown={(event) => {
        if (event.key === "Escape" && expanded) {
          setExpanded(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setExpanded(false);
      }}
    >
      <div className="wrap flex min-h-17 items-center justify-between gap-1 min-[380px]:gap-4 lg:min-h-20">
        <Link
          href={home}
          onClick={followLink}
          aria-label={name}
          className="flex min-w-0 items-center gap-2.5 text-xl font-bold tracking-tight hover:text-muted"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-accent text-white">
            <Terminal size={24} strokeWidth={2.6} aria-hidden />
          </span>
          <span dir="ltr" className="min-[460px]:hidden">
            AH
          </span>
          <span className="hidden min-[460px]:inline">{name}</span>
        </Link>
        <button
          ref={toggle}
          type="button"
          aria-expanded={expanded}
          aria-label={expanded ? labels.close : labels.open}
          aria-controls="navigation"
          onClick={() => setExpanded(!expanded)}
          className="order-last grid size-11 place-items-center hover:text-accent lg:hidden"
        >
          {expanded ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
        <nav
          id="navigation"
          aria-label={labels.label}
          className={`${expanded ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-line bg-paper px-[6%] pb-5 text-[15px] font-medium lg:static lg:ms-auto lg:flex lg:flex-row lg:gap-7 lg:border-0 lg:p-0`}
        >
          {navigation.map(([id, key]) => (
            <Link
              key={id}
              aria-current={active === id ? "location" : undefined}
              href={`${homeHash}${id}`}
              onClick={followLink}
              className="py-3 text-muted aria-[current=location]:font-semibold aria-[current=location]:text-ink aria-[current=location]:underline decoration-accent decoration-2 underline-offset-8 hover:text-ink hover:underline hover:decoration-accent hover:underline-offset-6"
            >
              {labels[key]}
            </Link>
          ))}
          <Link
            href={languageHref}
            hrefLang={otherLocale}
            lang={otherLocale}
            aria-label={labels.switchLanguageLabel}
            onClick={followLink}
            className="flex items-center gap-2 py-3 text-muted hover:text-ink lg:hidden"
          >
            <Languages size={17} aria-hidden />
            {labels.switchLanguage}
          </Link>
        </nav>
        <button
          type="button"
          className="ms-auto grid size-9 shrink-0 place-items-center rounded-full border border-line hover:border-accent lg:size-11"
          onClick={toggleTheme}
          aria-label={labels.theme}
        >
          <Moon className="moon" size={20} aria-hidden />
          <Sun className="sun" size={20} aria-hidden />
        </button>
        <Link
          href={languageHref}
          hrefLang={otherLocale}
          lang={otherLocale}
          aria-label={labels.switchLanguageLabel}
          className="hidden h-11 shrink-0 items-center gap-1.5 rounded-full border border-line px-3.5 text-sm font-medium hover:border-accent lg:flex"
        >
          <Languages size={17} aria-hidden />
          {labels.switchLanguage}
        </Link>
        <Link
          aria-current={active === "contact" ? "location" : undefined}
          href={`${homeHash}contact`}
          onClick={followLink}
          className="flex items-center gap-2 rounded-full aria-[current=location]:border-accent border border-ink px-3 py-2.5 text-sm font-semibold hover:border-accent hover:bg-panel min-[380px]:px-5 lg:ms-0"
        >
          {labels.contact}{" "}
          <ArrowUpRight
            size={16}
            className="hidden min-[380px]:block rtl:-scale-x-100"
            aria-hidden
          />
        </Link>
      </div>
      <div
        ref={progress}
        aria-hidden
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent rtl:origin-right"
        style={{ transform: "scaleX(0)" }}
      />
    </header>
  );
}
