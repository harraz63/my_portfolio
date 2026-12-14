"use client";

import Image from "next/image";
import { useState } from "react";
import { Expand } from "lucide-react";

const views = [
  {
    label: "Home",
    src: "/mabeet-main.png",
    alt: "Mabeet search and accommodation categories in Arabic",
  },
  {
    label: "Stays",
    src: "/mabeet-stays.png",
    alt: "City and coastal stays with prices and guest capacities",
  },
  {
    label: "Property",
    src: "/mabeet-detail.png",
    alt: "Cairo property photos, amenities and booking options",
  },
];

export function MabeetGallery() {
  const [active, setActive] = useState(views[0]);
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-panel shadow-xl shadow-black/5">
      <div
        role="group"
        aria-label="Mabeet screenshots"
        className="flex items-center gap-1 px-2 py-1"
      >
        {views.map((view) => (
          <button
            key={view.src}
            type="button"
            aria-pressed={view === active}
            onClick={() => setActive(view)}
            className="min-h-11 rounded-lg px-2 text-sm font-medium text-muted hover:text-ink aria-pressed:bg-paper aria-pressed:text-ink aria-pressed:underline aria-pressed:decoration-accent aria-pressed:underline-offset-4 sm:px-4"
          >
            {view.label}
          </button>
        ))}
        <a
          href={active.src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open full-size screenshot"
          className="ml-auto grid size-10 place-items-center rounded-lg hover:bg-paper"
        >
          <Expand size={17} aria-hidden />
        </a>
      </div>
      <a
        href={active.src}
        target="_blank"
        rel="noopener noreferrer"
        className="block cursor-zoom-in border-t border-line focus-visible:-outline-offset-4"
      >
        <Image
          src={active.src}
          alt={active.alt}
          width={1366}
          height={828}
          sizes="(min-width: 1024px) 530px, 88vw"
          loading="eager"
        />
      </a>
    </figure>
  );
}
