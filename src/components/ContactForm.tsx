"use client";

import { useState } from "react";
import { site } from "@/lib/site";

/**
 * Kontaktformular
 * – Ist NEXT_PUBLIC_FORMSPREE_ID gesetzt, wird per Formspree verschickt.
 * – Sonst öffnet sich das Mailprogramm mit vorausgefülltem Text (mailto).
 */
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

const presetMap: Record<string, string> = {
  website: site.contactPage.projectTypes[0],
  webapp: site.contactPage.projectTypes[1],
  app: site.contactPage.projectTypes[2],
};

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

export function ContactForm({ preset }: { preset?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [projectType, setProjectType] = useState<string>(
    (preset && presetMap[preset]) || site.contactPage.projectTypes[0],
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    if (data._gotcha) return; // Spam-Schutz (Honeypot)

    if (FORMSPREE_ID) {
      setStatus("sending");
      try {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ ...data, _subject: `Neue Anfrage: ${data.betrieb || data.name}` }),
        });
        if (!res.ok) throw new Error("Formspree error");
        setStatus("sent");
        form.reset();
      } catch {
        setStatus("error");
      }
      return;
    }

    const body = [
      `Name: ${data.name}`,
      `Betrieb: ${data.betrieb}`,
      `E-Mail: ${data.email}`,
      `Telefon: ${data.telefon || "-"}`,
      `Projekt: ${data.projekt}`,
      "",
      data.nachricht,
    ].join("\n");
    const subject = `Offerte-Anfrage: ${data.betrieb || data.name}`;
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("mailto");
  }

  if (status === "sent") {
    return (
      <div className="rounded-3xl border border-lime/40 bg-lime/10 p-8 sm:p-10">
        <p className="font-display text-3xl font-bold">Merci! 🙌</p>
        <p className="mt-3 text-paper/80">{site.contactPage.success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-ink-2 p-6 sm:p-10">
      <fieldset className="mb-8">
        <legend className="mb-4 text-sm font-medium text-paper/80">Was brauchst du?</legend>
        <div className="grid grid-cols-2 gap-2.5">
          {site.contactPage.projectTypes.map((t) => (
            <label
              key={t}
              className={`cursor-pointer rounded-2xl border px-4 py-3.5 text-sm font-medium transition-colors ${
                projectType === t ? "border-lime bg-lime text-ink" : "border-line hover:border-paper/40"
              }`}
            >
              <input
                type="radio"
                name="projekt"
                value={t}
                checked={projectType === t}
                onChange={() => setProjectType(t)}
                className="sr-only"
              />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Dein Name" name="name" required autoComplete="name" />
        <Field label="Betrieb" name="betrieb" placeholder="z.B. Pizzeria Bella" autoComplete="organization" />
        <Field label="E-Mail" name="email" type="email" required autoComplete="email" />
        <Field label="Telefon" name="telefon" type="tel" placeholder="optional" autoComplete="tel" />
      </div>
      <label className="mt-5 block">
        <span className="mb-2 block text-sm font-medium text-paper/80">Nachricht *</span>
        <textarea
          name="nachricht"
          required
          rows={5}
          placeholder="Erzähl mir kurz von deinem Betrieb und was du dir wünschst …"
          className="w-full resize-y rounded-2xl border border-line bg-ink px-4 py-3.5 text-base text-paper placeholder:text-mute/60 focus:border-lime focus:outline-none"
        />
      </label>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-lime px-6 py-4 text-base font-semibold text-ink transition-colors hover:bg-white disabled:opacity-60"
      >
        {status === "sending" ? "Wird gesendet …" : "Anfrage senden"}
      </button>
      <p className="mt-4 text-xs leading-relaxed text-mute">{site.contactPage.privacyNote}</p>
      {status === "mailto" && <p className="mt-4 rounded-xl bg-white/5 p-4 text-sm text-paper/80">{site.contactPage.mailtoNote}</p>}
      {status === "error" && (
        <p className="mt-4 rounded-xl bg-red-500/10 p-4 text-sm text-red-300">
          Da ist etwas schiefgelaufen. Schreib mir bitte direkt an {site.contact.email}.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-paper/80">
        {label}
        {required && " *"}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full rounded-2xl border border-line bg-ink px-4 py-3.5 text-base text-paper placeholder:text-mute/60 focus:border-lime focus:outline-none"
      />
    </label>
  );
}
