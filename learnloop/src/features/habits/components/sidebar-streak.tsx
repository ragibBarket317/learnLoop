import { FlameIcon } from "lucide-react";

import { getCurrentUser } from "@/features/user/queries";

export async function SidebarStreak() {
  const user = await getCurrentUser();

  return (
    <div className="flex items-center gap-3 rounded-lg border bg-background px-3 py-2.5">
      <FlameIcon className="size-5 text-warning" />
      <div className="text-sm">
        <p className="font-semibold">{user.streak.current} দিনের স্ট্রিক</p>
        <p className="text-xs text-muted-foreground">সেরা: {user.streak.longest} দিন</p>
      </div>
    </div>
  );
}
