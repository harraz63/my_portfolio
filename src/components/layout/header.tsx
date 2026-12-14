"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Menu, Moon, Sun, Terminal, X } from "lucide-react";

const navigation = [
  ["about", "About"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["github-stats", "GitHub"],
];

export function Header({ name }: { name: string }) {
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const progress = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll("main > section[id]"),
    );
    function update() {
      const range = document.documentElement.scrollHeight - innerHeight;
      const fraction =
        range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
      const current = sections
        .filter((section) => section.getBoundingClientRect().top <= 110)
        .at(-1)?.id;
      if (progress.current)
        progress.current.style.transform = "scaleX(" + fraction + ")";
      if (pathname.startsWith("/projects/")) setActive("projects");
      else if (fraction >= 0.999) setActive("contact");
      else
        setActive(
          current === "languages-tools" || current === "education"
            ? "skills"
            : (current ?? ""),
        );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // The theme still works when storage is blocked.
    }
  }

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("");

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
          href="/"
          onClick={followLink}
          aria-label={name}
          className="flex min-w-0 items-center gap-2.5 text-xl font-bold tracking-tight hover:text-muted"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-accent text-white">
            <Terminal size={24} strokeWidth={2.6} aria-hidden />
          </span>
          <span className="min-[460px]:hidden">{initials}</span>
          <span className="hidden min-[460px]:inline">{name}</span>
        </Link>
        <button
          ref={toggle}
          type="button"
          aria-expanded={expanded}
          aria-label={expanded ? "Close navigation" : "Open navigation"}
          aria-controls="navigation"
          onClick={() => setExpanded(!expanded)}
          className="order-last grid size-11 place-items-center hover:text-accent lg:hidden"
        >
          {expanded ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
        <nav
          id="navigation"
          aria-label="Main"
          className={`${expanded ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-line bg-paper px-[6%] pb-5 text-[15px] font-medium lg:static lg:ml-auto lg:flex lg:flex-row lg:gap-8 lg:border-0 lg:p-0`}
        >
          {navigation.map(([id, label]) => (
            <Link
              key={id}
              aria-current={active === id ? "location" : undefined}
              href={`/#${id}`}
              onClick={followLink}
              className="py-3 text-muted aria-[current=location]:font-semibold aria-[current=location]:text-ink aria-[current=location]:underline decoration-accent decoration-2 underline-offset-8 hover:text-ink hover:underline hover:decoration-accent hover:underline-offset-6"
            >
              {label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="ml-auto grid size-9 shrink-0 place-items-center rounded-full border border-line hover:border-accent lg:size-11"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
        >
          <Moon className="moon" size={20} aria-hidden />
          <Sun className="sun" size={20} aria-hidden />
        </button>
        <Link
          aria-current={active === "contact" ? "location" : undefined}
          href="/#contact"
          onClick={followLink}
          className="flex items-center gap-2 rounded-full aria-[current=location]:border-accent border border-ink px-3 py-2.5 text-sm font-semibold hover:border-accent hover:bg-panel min-[380px]:px-5 lg:ml-0"
        >
          Contact{" "}
          <ArrowUpRight
            size={16}
            className="hidden min-[380px]:block"
            aria-hidden
          />
        </Link>
      </div>
      <div
        ref={progress}
        aria-hidden
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent"
        style={{ transform: "scaleX(0)" }}
      />
    </header>
  );
}
