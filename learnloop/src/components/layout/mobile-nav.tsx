"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { bottomNav } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { MobileMoreMenu } from "./mobile-more-menu";

type MobileNavLinksProps = {
  pathname?: string;
  sidebarFooter?: React.ReactNode;
};

function isCurrent(pathname: string | undefined, href: string) {
  return pathname?.startsWith(href) ?? false;
}

export function MobileNavLinks({ pathname, sidebarFooter }: MobileNavLinksProps) {
  // "More" lights up on pages that are not in the bottom bar, like Stats or Settings.
  const isOnMorePage = pathname !== undefined && !bottomNav.some((item) => isCurrent(pathname, item.href));

  return (
    <nav
      aria-label="Menu"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      {bottomNav.map((item) => {
        const isActive = isCurrent(pathname, item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-muted-foreground outline-none focus-visible:bg-accent",
              isActive && "text-primary",
            )}
          >
            <item.icon className="size-5" />
            {item.title}
          </Link>
        );
      })}
      <MobileMoreMenu pathname={pathname} isActive={isOnMorePage} footer={sidebarFooter} />
    </nav>
  );
}

type MobileNavProps = {
  sidebarFooter?: React.ReactNode;
};

export function MobileNav({ sidebarFooter }: MobileNavProps) {
  const pathname = usePathname();

  return <MobileNavLinks pathname={pathname} sidebarFooter={sidebarFooter} />;
}
