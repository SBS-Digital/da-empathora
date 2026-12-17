import Image from "next/image";
import Link from "next/link";

export function LogoMark({ size = 44, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      src="/brand/logo-mark.svg"
      alt=""
      width={size}
      height={Math.round(size * (988 / 1088))}
      className={className}
      priority
    />
  );
}

export function LogoLockup({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Da Empathora home">
      <LogoMark size={compact ? 40 : 48} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.45rem] font-medium tracking-[0.08em] text-burgundy-800 sm:text-[1.6rem]">
          DA EMPATHORA
        </span>
        <span className="mt-1 hidden font-display text-[0.92rem] italic text-green-900 sm:block xl:hidden 2xl:block">
          Giving Hope. Changing Lives.
        </span>
      </span>
    </Link>
  );
}
