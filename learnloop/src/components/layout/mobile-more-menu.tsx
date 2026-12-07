"use client";

import { useState } from "react";
import { MenuIcon } from "lucide-react";

import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { SidebarNavLinks } from "./sidebar-nav";
import { ThemeToggle } from "./theme-toggle";

type MobileMoreMenuProps = {
  pathname?: string;
  isActive: boolean;
  footer?: React.ReactNode;
};

/** The "More" button of the bottom bar. It opens the full sidebar from the left. */
export function MobileMoreMenu({ pathname, isActive, footer }: MobileMoreMenuProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className={cn(
          "flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-muted-foreground outline-none focus-visible:bg-accent",
          isActive && "text-primary",
        )}
      >
        <MenuIcon className="size-5" />
        More
      </SheetTrigger>
      <SheetContent aria-describedby={undefined} className="gap-6 px-4 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <Logo className="px-2" onClick={close} />
        <div className="flex-1 overflow-y-auto">
          <SidebarNavLinks pathname={pathname} onNavigate={close} />
        </div>
        <div className="flex items-center justify-between rounded-lg border bg-background px-3 py-1.5 text-sm">
          <span className="font-medium">Theme</span>
          <ThemeToggle />
        </div>
        {footer}
      </SheetContent>
    </Sheet>
  );
}
