import { FlameIcon } from "lucide-react";

import { getCurrentUser } from "@/features/user/queries";

export async function SidebarStreak() {
  const user = await getCurrentUser();

  return (
    <div className="flex items-center gap-3 rounded-lg border bg-background px-3 py-2.5">
      <FlameIcon className="size-5 text-warning" />
      <div className="text-sm">
        <p className="font-semibold">{user.streak.current}-day streak</p>
        <p className="text-xs text-muted-foreground">Best: {user.streak.longest} days</p>
      </div>
    </div>
  );
}
