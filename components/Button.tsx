import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "green" | "burgundy" | "outline" | "light" | "outline-light";
type Size = "sm" | "md";

const variants: Record<Variant, string> = {
  green: "bg-green-900 text-ivory hover:bg-green-950",
  burgundy: "bg-burgundy-800 text-ivory hover:bg-burgundy-900",
  outline: "border border-green-900/40 text-green-900 hover:border-green-900 hover:bg-green-900 hover:text-ivory",
  light: "bg-ivory text-green-900 hover:bg-beige",
  "outline-light": "border border-ivory/50 text-ivory hover:border-ivory hover:bg-ivory hover:text-green-900",
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-2.5 text-[0.72rem]",
  md: "px-7 py-3.5 text-[0.76rem]",
};

export function buttonClass(variant: Variant = "green", size: Size = "md", extra = "") {
  return `inline-flex items-center justify-center gap-2 rounded-full text-center sm:whitespace-nowrap font-semibold uppercase tracking-[0.18em] transition-colors duration-200 ${variants[variant]} ${sizes[size]} ${extra}`;
}

export function ButtonLink({
  href,
  children,
  variant = "green",
  size = "md",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)}>
      {children}
    </Link>
  );
}
