"use client";

import { type FormEvent, useState } from "react";
import { Send } from "lucide-react";

type Status = "idle" | "sending" | "sent" | "error" | "inactive";

export function ContactForm({ recipient }: { recipient: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const pending = status === "sending";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    if (fields.get("_honey")) return;

    setStatus("sending");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fields,
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (/activat|confirm your email/i.test(result.message)) {
        setStatus("inactive");
      } else if (
        response.ok &&
        (result.success === true || result.success === "true")
      ) {
        form.reset();
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      action={`https://formsubmit.co/ajax/${recipient}`}
      method="post"
      onSubmit={submit}
      onInput={() => setStatus("idle")}
      className="rounded-2xl border border-line bg-panel p-5 sm:p-8"
    >
      <input type="hidden" name="_subject" value="New portfolio message" />
      <input
        type="text"
        name="_honey"
        hidden
        tabIndex={-1}
        autoComplete="off"
      />
      <fieldset disabled={pending} className="grid gap-5">
        <label className="grid gap-2 text-sm font-medium">
          Name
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
          Email
          <input
            name="email"
            required
            type="email"
            autoComplete="email"
            maxLength={254}
            className="contact-field"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Message
          <textarea
            name="message"
            required
            rows={6}
            maxLength={5000}
            className="contact-field resize-y"
            onChange={(event) => {
              const field = event.currentTarget;
              field.setCustomValidity(
                field.value.trim() ? "" : "Enter a message.",
              );
            }}
          />
        </label>
        <button
          type="submit"
          className="action bg-ink text-white hover:bg-[#38393a] disabled:cursor-wait disabled:bg-muted"
        >
          <Send aria-hidden size={18} />
          {pending ? "Sending…" : "Send message"}
        </button>
      </fieldset>
      <div role="status" className="text-sm font-medium">
        {status === "sent" && (
          <p className="mt-4">
            Thanks for reaching out. Your message was submitted.
          </p>
        )}
        {(status === "error" || status === "inactive") && (
          <p className="mt-4">
            {status === "inactive"
              ? "This form is awaiting email activation."
              : "I couldn’t confirm delivery."}{" "}
            Please email{" "}
            <a className="underline" href={`mailto:${recipient}`}>
              {recipient}
            </a>{" "}
            directly.
          </p>
        )}
      </div>
    </form>
  );
}
