"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

type Labels = { copy: string; copied: string; failed: string };

export function CopyEmail({
  email,
  labels,
}: {
  email: string;
  labels: Labels;
}) {
  const [status, setStatus] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus(labels.copied);
    } catch {
      setStatus(labels.failed);
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(""), 3000);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={labels.copy}
        title={labels.copy}
        className="absolute top-1/2 end-10 grid size-10 -translate-y-1/2 place-items-center rounded-lg bg-paper hover:text-accent"
      >
        {status === labels.copied ? (
          <Check size={19} aria-hidden />
        ) : (
          <Copy size={19} aria-hidden />
        )}
      </button>
      <span
        role="status"
        className="absolute end-0 bottom-full rounded-md bg-ink text-sm text-paper not-empty:px-3 not-empty:py-2"
      >
        {status}
      </span>
    </>
  );
}
