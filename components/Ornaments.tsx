// Small brand ornaments derived from the logo: the three gold leaves and the thin tagline rules.

export function Leaves({ className = "", color = "var(--color-gold-500)" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden="true" fill={color}>
      <path d="M60 0c4.5 9 5 26 0 42-5-16-4.5-33 0-42z" />
      <path d="M17 13c13 4 25 15 30 31-14-5-26-17-30-31z" />
      <path d="M103 13c-13 4-25 15-30 31 14-5 26-17 30-31z" />
    </svg>
  );
}

export function Eyebrow({
  children,
  tone = "gold",
  center = false,
  className = "",
}: {
  children: React.ReactNode;
  tone?: "gold" | "burgundy" | "green" | "light";
  center?: boolean;
  className?: string;
}) {
  const text = {
    gold: "text-gold-500",
    burgundy: "text-burgundy-800",
    green: "text-green-900",
    light: "text-gold-300",
  }[tone];
  const rule = tone === "light" ? "bg-gold-300/70" : "bg-gold-500";
  return (
    <p className={`eyebrow flex items-center gap-3 ${center ? "justify-center" : ""} ${text} ${className}`}>
      <span className={`h-px w-8 ${rule}`} aria-hidden="true" />
      {children}
      {center && <span className={`h-px w-8 ${rule}`} aria-hidden="true" />}
    </p>
  );
}

export function LeafDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-5 ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-gold-500/60 sm:w-28" />
      <Leaves className="h-7 w-14" />
      <span className="h-px w-16 bg-gold-500/60 sm:w-28" />
    </div>
  );
}
