"use client";

import { useId, useState, type FormEvent } from "react";
import { isPreview } from "@/content/site";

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

export function PreviewForm({
  fields,
  submitLabel = "Send",
  successMessage = "Thank you. We'll be in touch.",
  variant = "light",
}: {
  fields: Field[];
  submitLabel?: string;
  successMessage?: string;
  variant?: Variant;
}) {
  const uid = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const dark = variant === "inline-dark";

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    for (const f of fields) {
      const v = String(data.get(f.name) ?? "").trim();
      if (f.required && !v) next[f.name] = `Please enter your ${f.label.toLowerCase()}.`;
      else if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
        next[f.name] = "Please enter a valid email address.";
    }
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  }

  if (sent) {
    return (
      <div
        role="status"
        className={`mt-5 rounded-2xl px-5 py-4 text-[0.95rem] ${
          dark ? "bg-ivory/10 text-ivory" : "border border-green-900/20 bg-green-100 text-green-900"
        }`}
      >
        <p className="font-display text-xl">{successMessage}</p>
        {isPreview && (
          <p className={`mt-1 text-[0.8rem] ${dark ? "text-ivory/60" : "text-ink-soft"}`}>
            Preview only: this form is not connected yet, so nothing was sent.
          </p>
        )}
      </div>
    );
  }

  const input = dark
    ? "w-full rounded-full border border-ivory/25 bg-transparent px-5 py-3 text-ivory placeholder:text-ivory/45 focus:border-gold-300 focus:outline-none"
    : `w-full rounded-xl border border-ink/15 ${
        variant === "beige" ? "bg-ivory" : "bg-white"
      } px-4 py-3 text-ink placeholder:text-ink-soft/60 focus:border-green-900 focus:outline-none focus:ring-2 focus:ring-green-900/15`;

  if (dark) {
    const f = fields[0];
    const id = `${uid}-${f.name}`;
    return (
      <form onSubmit={onSubmit} noValidate className="mt-5">
        <label htmlFor={id} className="sr-only">
          {f.label}
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id={id}
            name={f.name}
            type={f.type ?? "text"}
            placeholder={f.label}
            className={input}
            aria-invalid={!!errors[f.name]}
            aria-describedby={errors[f.name] ? `${id}-err` : undefined}
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-gold-500 px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-green-950 transition-colors hover:bg-gold-300"
          >
            {submitLabel}
          </button>
        </div>
        {errors[f.name] && (
          <p id={`${id}-err`} className="mt-2 text-[0.8rem] text-gold-300">
            {errors[f.name]}
          </p>
        )}
        {isPreview && <p className="mt-3 text-[0.72rem] text-ivory/45">Preview: forms are not live yet.</p>}
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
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
              <input {...common} type={f.type ?? "text"} placeholder={f.placeholder} className={input} />
            )}
            {err && (
              <p id={`${id}-err`} className="mt-1.5 text-[0.8rem] text-burgundy-800">
                {err}
              </p>
            )}
          </div>
        );
      })}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-green-900 px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-green-950"
        >
          {submitLabel}
        </button>
        {isPreview && <p className="text-[0.78rem] text-ink-soft">Preview: forms are not live yet.</p>}
      </div>
    </form>
  );
}
