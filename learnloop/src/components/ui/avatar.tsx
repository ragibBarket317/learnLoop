import * as React from "react";

import { cn } from "@/lib/utils";

type AvatarProps = React.ComponentProps<"span"> & {
  name: string;
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function Avatar({ name, className, ...props }: AvatarProps) {
  return (
    <span
      data-slot="avatar"
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground",
        className,
      )}
      {...props}
    >
      {getInitials(name)}
    </span>
  );
}

export { Avatar };
