"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { giveLink, nav } from "@/content/site";
import { LogoLockup } from "./Logo";
import { ButtonLink } from "./Button";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) document.body.dataset.menuOpen = "true";
    else delete document.body.dataset.menuOpen;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-gold-500/25 bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <LogoLockup />

        <nav aria-label="Main" className="hidden items-center gap-5 xl:flex 2xl:gap-6">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-[0.74rem] font-semibold uppercase tracking-[0.12em] transition-colors hover:text-burgundy-800 ${
                  active ? "text-burgundy-800" : "text-ink"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <ButtonLink href={giveLink.href} variant="burgundy" size="sm">
            {giveLink.label}
          </ButtonLink>
        </nav>

        <button
          type="button"
          className="relative flex h-11 w-11 items-center justify-center rounded-full text-green-900 xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span
            className={`absolute h-[2px] w-6 bg-current transition-transform duration-300 ${
              open ? "rotate-45" : "-translate-y-[7px]"
            }`}
          />
          <span className={`absolute h-[2px] w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
          <span
            className={`absolute h-[2px] w-6 bg-current transition-transform duration-300 ${
              open ? "-rotate-45" : "translate-y-[7px]"
            }`}
          />
        </button>
      </div>

      <div
        id="mobile-menu"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
        className={`absolute inset-x-0 top-full z-30 h-[calc(100dvh-5rem)] overflow-y-auto bg-ivory px-6 pb-10 pt-8 transition-all duration-300 xl:hidden ${
          open ? "visible opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          <Link href="/" className="border-b border-beige py-4 font-display text-3xl text-green-900">
            Home
          </Link>
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`border-b border-beige py-4 font-display text-3xl ${
                pathname === item.href ? "text-burgundy-800" : "text-green-900"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8">
          <ButtonLink href={giveLink.href} variant="burgundy" className="w-full justify-center">
            {giveLink.label}
          </ButtonLink>
        </div>
        <p className="mt-10 text-center font-display text-lg italic text-green-900">Giving Hope. Changing Lives.</p>
      </div>
    </header>
  );
}
