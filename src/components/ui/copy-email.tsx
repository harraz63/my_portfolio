"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus("Select the address to copy it manually.");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(""), 3000);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        title="Copy email address"
        className="absolute top-1/2 right-10 grid size-10 -translate-y-1/2 place-items-center rounded-lg bg-paper hover:text-accent"
      >
        {status === "Copied" ? (
          <Check size={19} aria-hidden />
        ) : (
          <Copy size={19} aria-hidden />
        )}
      </button>
      <span
        role="status"
        className="absolute right-0 bottom-full rounded-md bg-ink text-sm text-paper not-empty:px-3 not-empty:py-2"
      >
        {status}
      </span>
    </>
  );
}
