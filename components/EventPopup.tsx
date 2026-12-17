"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { featuredEvent, saveTheDate } from "@/content/site";
import { SiteForm } from "./SiteForm";

const KEY = "de-popup";
const SNOOZE_DAYS = 14;
const DELAY_MS = 8000;
const SCROLL_SHARE = 0.35;
const HIDDEN_ON = ["/contact", "/privacy", "/terms"];

function readState(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
function writeState(v: string) {
  try {
    localStorage.setItem(KEY, v);
  } catch {}
}
function shouldShow() {
  const v = readState();
  if (!v) return true;
  if (v === "signed") return false;
  const until = Number(v);
  return !Number.isFinite(until) || Date.now() > until;
}

let shownThisVisit = false;

export function EventPopup() {
  const pathname = usePathname();
  const ref = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);
  const reserve = featuredEvent.registration.url;

  const open = useCallback(() => {
    const d = ref.current;
    if (!d || d.open || shownThisVisit) return;
    if (document.body.dataset.menuOpen) return;
    shownThisVisit = true;
    setMounted(true);
    d.showModal();
  }, []);

  const close = useCallback(() => {
    ref.current?.close();
  }, []);

  useEffect(() => {
    if (shownThisVisit || HIDDEN_ON.includes(pathname) || !shouldShow()) return;
    const timer = window.setTimeout(open, DELAY_MS);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= SCROLL_SHARE) open();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname, open]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => {
      if (readState() !== "signed") writeState(String(Date.now() + SNOOZE_DAYS * 864e5));
    };
    const onClick = (e: MouseEvent) => {
      if (e.target === d) close(); // backdrop
    };
    d.addEventListener("close", onClose);
    d.addEventListener("click", onClick);
    return () => {
      d.removeEventListener("close", onClose);
      d.removeEventListener("click", onClick);
    };
  }, [close]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="event-popup-title"
      className="event-popup m-0 mt-auto max-h-[90dvh] w-full max-w-none overflow-y-auto rounded-t-[1.75rem] bg-ivory p-0 text-ink shadow-2xl backdrop:bg-burgundy-900/60 sm:m-auto sm:max-h-[88dvh] sm:max-w-[30rem] sm:rounded-[1.75rem]"
    >
      <button
        type="button"
        onClick={close}
        className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-ivory/90 text-burgundy-800 shadow ring-1 ring-burgundy-800/15 hover:bg-ivory"
        aria-label="Close"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      {mounted &&
        (saveTheDate.image ? (
          <div className="relative h-[28dvh] max-h-64 w-full bg-burgundy-900 sm:h-60">
            <Image src={saveTheDate.image} alt={saveTheDate.alt} fill sizes="480px" className="object-contain" />
          </div>
        ) : (
          <div className="relative overflow-hidden bg-burgundy-800 px-7 pb-5 pt-7 text-center text-ivory sm:pb-7 sm:pt-9">
            <p className="eyebrow text-gold-300">{saveTheDate.heading}</p>
            <p className="mt-2 font-display text-[1.8rem] italic leading-tight sm:mt-3 sm:text-[2.1rem]">
              Grace, Glamour <span className="text-gold-300">&amp;</span> Glory
            </p>
            <p className="mt-2 font-display text-xl text-gold-300 sm:mt-3">{featuredEvent.datesLabel}</p>
          </div>
        ))}

      <div className="px-6 pb-6 pt-5 sm:px-8 sm:pb-7 sm:pt-6">
        <h2 id="event-popup-title" className="font-display text-[1.7rem] leading-tight text-green-900 sm:text-3xl">
          {reserve ? "Registration is open" : "Be the first to know"}
        </h2>
        <p className="mt-2 text-[0.95rem] text-ink-soft">
          {reserve ? "Early-bird registration for Grace, Glamour & Glory is open." : saveTheDate.line}
        </p>
        <div className="mt-5">
          {reserve ? (
            <a
              href={reserve}
              target="_blank"
              rel="noopener"
              onClick={() => writeState("signed")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-burgundy-800 px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-burgundy-900"
            >
              Reserve Your Spot <span aria-hidden="true">↗</span>
            </a>
          ) : (
            mounted && (
              <SiteForm
                form="event_signup"
                variant="beige"
                consent
                submitLabel="Notify Me"
                successMessage="You're on the list."
                onSent={() => writeState("signed")}
                fields={[
                  { name: "name", label: "Name", required: true },
                  { name: "email", label: "Email", type: "email", required: true },
                ]}
              />
            )
          )}
        </div>
      </div>
    </dialog>
  );
}
