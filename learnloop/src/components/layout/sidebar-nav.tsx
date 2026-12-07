"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { mainNav } from "@/config/navigation";
import { cn } from "@/lib/utils";

type SidebarNavLinksProps = {
  pathname?: string;
  onNavigate?: () => void;
};

export function SidebarNavLinks({ pathname, onNavigate }: SidebarNavLinksProps) {
  return (
    <nav className="flex flex-col gap-1" aria-label="Main">
      {mainNav.map((item) => {
        const isActive = pathname?.startsWith(item.href) ?? false;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm lg:py-2 font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
              isActive && "bg-primary/10 text-primary hover:bg-primary/10 hover:text-primary",
            )}
          >
            <item.icon className="size-4" />
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}

export function SidebarNav() {
  const pathname = usePathname();

  return <SidebarNavLinks pathname={pathname} />;
}
