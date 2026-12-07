import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  /** Shows only the mark on small phones, where the header is tight. */
  hideNameOnMobile?: boolean;
  onClick?: () => void;
};

export function Logo({ className, hideNameOnMobile = false, onClick }: LogoProps) {
  return (
    <Link
      href="/dashboard"
      onClick={onClick}
      aria-label={siteConfig.name}
      className={cn("flex items-center gap-2 font-display text-lg font-bold", className)}
    >
      <span className="relative flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
          <path
            d="M7 12a5 5 0 1 0 5-5"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M12 3.5 15 7l-3.5 2.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="absolute -right-1 -bottom-1 size-3 rounded-full border-2 border-card bg-highlight" />
      </span>
      <span className={cn(hideNameOnMobile && "hidden sm:inline")}>{siteConfig.name}</span>
    </Link>
  );
}
