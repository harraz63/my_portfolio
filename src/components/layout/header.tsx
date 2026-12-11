"use client";

import { type MouseEvent, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Terminal, X } from "lucide-react";

const navigation = [
  ["about", "About"],
  ["languages-tools", "Tools"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["github-stats", "GitHub"],
];

export function Header({ name }: { name: string }) {
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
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
          className={`${expanded ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-line bg-paper px-[6%] pb-5 text-[15px] font-medium lg:static lg:flex lg:flex-row lg:gap-8 lg:border-0 lg:p-0`}
        >
          {navigation.map(([id, label]) => (
            <Link
              key={id}
              href={`/#${id}`}
              onClick={followLink}
              className="py-3 text-muted hover:text-ink hover:underline hover:decoration-accent hover:underline-offset-6"
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link
          href="/#contact"
          onClick={followLink}
          className="ml-auto flex items-center gap-2 rounded-full border border-ink px-3 py-2.5 text-sm font-semibold hover:border-accent hover:bg-white min-[380px]:px-5 lg:ml-0"
        >
          Contact{" "}
          <ArrowUpRight
            size={16}
            className="hidden min-[380px]:block"
            aria-hidden
          />
        </Link>
      </div>
    </header>
  );
}
