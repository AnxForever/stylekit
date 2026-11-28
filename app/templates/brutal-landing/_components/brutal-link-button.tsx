import { LocalizedLink as Link } from "@/components/i18n/localized-link";
import type { ReactNode } from "react";

type BrutalLinkButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  className?: string;
  prefetch?: boolean;
  onClick?: () => void;
};

const BASE_STYLES =
  "inline-flex items-center justify-center font-black border-2 md:border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] md:hover:translate-x-[4px] md:hover:translate-y-[4px] transition-[box-shadow,transform] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ff006e] focus-visible:ring-offset-2";

const VARIANT_STYLES = {
  primary: "bg-black text-white hover:bg-[#ff006e]",
  secondary: "bg-white text-black hover:bg-[#ccff00]",
} as const;

const SIZE_STYLES = {
  sm: "px-3 py-1.5 text-xs md:px-4 md:py-2 md:text-sm",
  md: "px-4 py-2 text-sm md:px-6 md:py-3 md:text-base",
  lg: "px-6 py-3 text-base md:px-8 md:py-4 md:text-lg",
} as const;

export function BrutalLinkButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  prefetch,
  onClick,
}: BrutalLinkButtonProps) {
  return (
    <Link
      href={href}
      prefetch={prefetch}
      onClick={onClick}
      className={`${BASE_STYLES} ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`.trim()}
    >
      {children}
    </Link>
  );
}
