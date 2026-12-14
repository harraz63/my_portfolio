"use client";

import { type FormEvent, useState, useTransition } from "react";
import { Send } from "lucide-react";
import { type ContactResult, sendContactMessage } from "@/lib/contact";
import type { Dictionary } from "@/i18n/dictionary";

type Props = { recipient: string; labels: Dictionary["contact"]["form"] };

export function ContactForm({ recipient, labels }: Props) {
  const [status, setStatus] = useState<ContactResult | "idle">("idle");
  const [pending, startTransition] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    startTransition(async () => {
      try {
        const result = await sendContactMessage(fields);
        if (result === "sent") form.reset();
        setStatus(result);
      } catch {
        setStatus("error");
      }
    });
  }

  const failed = status !== "idle" && status !== "sent";

  return (
    <form
      onSubmit={submit}
      onInput={() => setStatus("idle")}
      className="rounded-2xl border border-line bg-panel p-5 sm:p-8"
    >
      <input
        type="text"
        name="_honey"
        hidden
        tabIndex={-1}
        autoComplete="off"
      />
      <fieldset disabled={pending} className="grid gap-5">
        <label className="grid gap-2 text-sm font-medium">
          {labels.name}
          <input
            name="name"
            required
            autoComplete="name"
            maxLength={100}
            pattern=".*\S.*"
            className="contact-field"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          {labels.email}
          <input
            name="email"
            required
            type="email"
            dir="ltr"
            autoComplete="email"
            maxLength={254}
            className="contact-field rtl:text-end"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          {labels.message}
          <textarea
            name="message"
            required
            rows={6}
            maxLength={5000}
            className="contact-field resize-y"
            onChange={(event) => {
              const field = event.currentTarget;
              field.setCustomValidity(
                field.value.trim() ? "" : labels.emptyMessage,
              );
            }}
          />
        </label>
        <button
          type="submit"
          className="action bg-ink text-white hover:bg-[#38393a] disabled:cursor-wait disabled:bg-muted"
        >
          <Send aria-hidden size={18} className="rtl:-scale-x-100" />
          {pending ? labels.sending : labels.send}
        </button>
      </fieldset>
      <div role="status" className="text-sm font-medium">
        {status === "sent" && <p className="mt-4">{labels.sent}</p>}
        {failed && (
          <p className="mt-4">
            {status === "limited" ? labels.limited : labels.error}{" "}
            {labels.fallback}{" "}
            <a className="underline" dir="ltr" href={`mailto:${recipient}`}>
              {recipient}
            </a>
            {labels.directly && ` ${labels.directly}`}
          </p>
        )}
      </div>
    </form>
  );
}
