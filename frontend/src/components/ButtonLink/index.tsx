import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

// Hlavní akce = výplň v barvě webu s textem on-brand (kontrast viz globals.css), vedlejší = obrys,
// dark = tmavé tlačítko na výplni v barvě webu (banner s motivem Barva webu).
const VARIANTS = {
  primary: "bg-brand-500 text-on-brand hover:bg-brand-400",
  outline: "border border-line-strong text-fg hover:border-white/30 hover:bg-white/[0.05]",
  dark: "bg-canvas text-fg hover:bg-deep",
} as const;

export type ButtonVariant = keyof typeof VARIANTS;

type Props = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
};

export function ButtonLink({ href, children, variant = "primary", arrow = false, className = "", onClick }: Props) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group/button inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400 ${VARIANTS[variant]} ${className}`}
    >
      {children}
      {arrow && <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover/button:translate-x-0.5" />}
    </Link>
  );
}
