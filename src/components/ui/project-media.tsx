"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Expand, X } from "lucide-react";

export type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  label?: string;
};

type Labels = {
  enlarge: string;
  openFull: string;
  close: string;
  group: string;
};

/** A full-screen view of one screenshot, optimized like the inline image. */
function useLightbox(labels: Labels) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [shot, setShot] = useState<Shot | null>(null);

  function open(next: Shot) {
    setShot(next);
    dialog.current?.showModal();
  }

  const element = (
    <dialog
      ref={dialog}
      aria-label={shot?.alt}
      onClose={() => setShot(null)}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
      className="m-auto max-h-[94vh] max-w-[94vw] overflow-visible bg-transparent p-0 backdrop:bg-black/80"
    >
      {shot && (
        <figure className="relative">
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes="94vw"
            className="max-h-[88vh] w-auto rounded-xl object-contain"
          />
          <figcaption className="mt-2 text-center text-sm text-white/85">
            {shot.alt}
          </figcaption>
          <button
            type="button"
            autoFocus
            onClick={() => dialog.current?.close()}
            aria-label={labels.close}
            className="absolute -top-3 -end-3 grid size-11 place-items-center rounded-full bg-white text-[#191a1b] shadow-lg hover:bg-[#eee]"
          >
            <X size={20} aria-hidden />
          </button>
        </figure>
      )}
    </dialog>
  );

  return { open, element };
}

export function PhoneScreens({
  shots,
  labels,
}: {
  shots: Shot[];
  labels: Labels;
}) {
  const lightbox = useLightbox(labels);
  return (
    <figure
      dir="ltr"
      className="flex items-center justify-center gap-2 rounded-2xl border border-line bg-panel p-3 shadow-xl shadow-black/5 sm:gap-4 sm:p-5"
    >
      {shots.map((shot) => (
        <button
          key={shot.src}
          type="button"
          onClick={() => lightbox.open(shot)}
          aria-label={`${labels.enlarge}: ${shot.alt}`}
          className="min-w-0 flex-1 cursor-zoom-in overflow-hidden rounded-xl shadow-md ring-1 ring-line hover:ring-accent sm:rounded-2xl"
        >
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes="(min-width: 1024px) 160px, 27vw"
            loading="eager"
          />
        </button>
      ))}
      {lightbox.element}
    </figure>
  );
}

export function TabbedScreens({
  shots,
  labels,
}: {
  shots: Shot[];
  labels: Labels;
}) {
  const [active, setActive] = useState(shots[0]);
  const lightbox = useLightbox(labels);
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-panel shadow-xl shadow-black/5">
      <div
        role="group"
        aria-label={labels.group}
        className="flex items-center gap-1 px-2 py-1"
      >
        {shots.map((shot) => (
          <button
            key={shot.src}
            type="button"
            aria-pressed={shot === active}
            onClick={() => setActive(shot)}
            className="min-h-11 rounded-lg px-2 text-sm font-medium text-muted hover:text-ink aria-pressed:bg-paper aria-pressed:text-ink aria-pressed:underline aria-pressed:decoration-accent aria-pressed:underline-offset-4 sm:px-4"
          >
            {shot.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => lightbox.open(active)}
          aria-label={labels.openFull}
          className="ms-auto grid size-10 place-items-center rounded-lg hover:bg-paper"
        >
          <Expand size={17} aria-hidden />
        </button>
      </div>
      <button
        type="button"
        onClick={() => lightbox.open(active)}
        aria-label={`${labels.enlarge}: ${active.alt}`}
        className="block w-full cursor-zoom-in border-t border-line focus-visible:-outline-offset-4"
      >
        <Image
          src={active.src}
          alt={active.alt}
          width={active.width}
          height={active.height}
          sizes="(min-width: 1024px) 530px, 88vw"
          loading="eager"
        />
      </button>
      {lightbox.element}
    </figure>
  );
}

export function BrowserScreen({
  shot,
  url,
  labels,
}: {
  shot: Shot;
  url: string;
  labels: Labels;
}) {
  const lightbox = useLightbox(labels);
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-panel shadow-xl shadow-black/5">
      <figcaption
        dir="ltr"
        className="relative py-3 text-center font-mono text-xs text-muted"
      >
        <span aria-hidden className="absolute left-4 tracking-widest">
          •••
        </span>
        {url}
      </figcaption>
      <button
        type="button"
        onClick={() => lightbox.open(shot)}
        aria-label={`${labels.enlarge}: ${shot.alt}`}
        className="block w-full cursor-zoom-in focus-visible:-outline-offset-4"
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes="(min-width: 1024px) 530px, 88vw"
          loading="eager"
        />
      </button>
      {lightbox.element}
    </figure>
  );
}
