"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { site } from "@/content/site";
import type { FormId } from "@/lib/forms";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  options?: string[];
  placeholder?: string;
  full?: boolean;
};

type Variant = "light" | "beige" | "inline-dark";
type Status = "idle" | "sending" | "sent" | "error";

export function SiteForm({
  form,
  fields,
  submitLabel = "Send",
  successMessage = "Thank you. We'll be in touch.",
  variant = "light",
  consent = false,
  onSent,
}: {
  form: FormId;
  fields: Field[];
  submitLabel?: string;
  successMessage?: string;
  variant?: Variant;
  /** Show the "we only email you about Da Empathora" line. Use on forms that sign people up for updates. */
  consent?: boolean;
  onSent?: () => void;
}) {
  const uid = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const startedAt = useRef<number>(0);
  const dark = variant === "inline-dark";

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    const payload: Record<string, string> = {};
    for (const f of fields) {
      const v = String(data.get(f.name) ?? "").trim();
      payload[f.name] = v;
      if (f.required && !v) next[f.name] = `Please enter your ${f.label.toLowerCase()}.`;
      else if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
        next[f.name] = "Please enter a valid email address.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form,
          ...payload,
          website: String(data.get("website") ?? ""),
          elapsedMs: Date.now() - startedAt.current,
          path: window.location.pathname,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      onSent?.();
    } catch {
      setStatus("error");
    }
  }

  const live = (
    <div aria-live="polite" className="sr-only">
      {status === "sending" ? "Sending." : status === "error" ? "Your message was not sent." : ""}
    </div>
  );

  if (status === "sent") {
    return (
      <div
        role="status"
        className={`mt-5 rounded-2xl px-5 py-4 text-[0.95rem] ${
          dark ? "bg-ivory/15 text-ivory" : "border border-green-900/20 bg-green-100 text-green-900"
        }`}
      >
        <p className="font-display text-xl">{successMessage}</p>
      </div>
    );
  }

  const errorNote = status === "error" && (
    <p role="alert" className={`text-[0.85rem] ${dark ? "text-gold-300" : "text-burgundy-800"}`}>
      Sorry, that didn&rsquo;t go through. Please try again, or email us at{" "}
      <a href={`mailto:${site.email}`} className="underline underline-offset-2">
        {site.email}
      </a>
      .
    </p>
  );

  const consentNote = consent && (
    <p className={`text-[0.75rem] leading-relaxed ${dark ? "text-ivory/80" : "text-ink-soft"}`}>
      We only email you about Da Empathora. Unsubscribe anytime.{" "}
      <Link href="/privacy" className="underline underline-offset-2">
        Privacy Policy
      </Link>
    </p>
  );

  // Hidden from people and screen readers; bots that fill it are ignored.
  const honeypot = (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor={`${uid}-website`}>Website</label>
      <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );

  const sending = status === "sending";

  const input = dark
    ? "w-full rounded-full border border-ivory/40 bg-transparent px-5 py-3 text-base text-ivory placeholder:text-ivory/75 focus:border-gold-300 focus:outline-none"
    : `w-full rounded-xl border border-ink/15 ${
        variant === "beige" ? "bg-ivory" : "bg-white"
      } px-4 py-3 text-base text-ink placeholder:text-ink-soft/60 focus:border-green-900 focus:outline-none focus:ring-2 focus:ring-green-900/15`;

  if (dark) {
    const f = fields[0];
    const id = `${uid}-${f.name}`;
    return (
      <form onSubmit={onSubmit} noValidate className="relative mt-5 space-y-3">
        {honeypot}
        {live}
        <label htmlFor={id} className="sr-only">
          {f.label}
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id={id}
            name={f.name}
            type={f.type ?? "text"}
            autoComplete={f.type === "email" ? "email" : undefined}
            placeholder={f.label}
            className={input}
            aria-invalid={!!errors[f.name]}
            aria-describedby={errors[f.name] ? `${id}-err` : undefined}
          />
          <button
            type="submit"
            disabled={sending}
            className="shrink-0 rounded-full bg-gold-500 px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-burgundy-900 transition-colors hover:bg-gold-300 disabled:opacity-70"
          >
            {sending ? "Sending…" : submitLabel}
          </button>
        </div>
        {errors[f.name] && (
          <p id={`${id}-err`} className="text-[0.8rem] text-gold-300">
            {errors[f.name]}
          </p>
        )}
        {errorNote}
        {consentNote}
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-4 sm:grid-cols-2">
      {honeypot}
      {live}
      {fields.map((f) => {
        const id = `${uid}-${f.name}`;
        const err = errors[f.name];
        const common = {
          id,
          name: f.name,
          "aria-invalid": !!err,
          "aria-describedby": err ? `${id}-err` : undefined,
        };
        return (
          <div key={f.name} className={f.full || f.type === "textarea" ? "sm:col-span-2" : ""}>
            <label htmlFor={id} className="mb-1.5 block text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-ink">
              {f.label}
              {f.required && <span className="text-burgundy-800"> *</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea {...common} rows={5} placeholder={f.placeholder} className={input} />
            ) : f.type === "select" ? (
              <select {...common} className={input} defaultValue={f.options?.[0]}>
                {f.options?.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input
                {...common}
                type={f.type ?? "text"}
                autoComplete={f.type === "email" ? "email" : f.name === "name" ? "name" : undefined}
                placeholder={f.placeholder}
                className={input}
              />
            )}
            {err && (
              <p id={`${id}-err`} className="mt-1.5 text-[0.8rem] text-burgundy-800">
                {err}
              </p>
            )}
          </div>
        );
      })}
      <div className="flex flex-col gap-3 sm:col-span-2">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center justify-center self-start rounded-full bg-green-900 px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-green-950 disabled:opacity-70"
        >
          {sending ? "Sending…" : submitLabel}
        </button>
        {errorNote}
        {consentNote}
      </div>
    </form>
  );
}
