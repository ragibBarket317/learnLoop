import Link from "next/link";
import { AlarmClockIcon, GiftIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { XP_REWARDS } from "@/features/habits/lib/level";
import type { ModuleChallenge } from "../types";

type ModuleChallengeStatusProps = {
  challenge: ModuleChallenge;
};

function describeDaysLeft(daysLeft: number) {
  if (daysLeft === 0) return "আজই ডেডলাইন! 😱";
  if (daysLeft === 1) return "কালই ডেডলাইন!";
  return `আর ${daysLeft} দিন বাকি`;
}

export function ModuleChallengeStatus({ challenge }: ModuleChallengeStatusProps) {
  if (challenge.state === "no_deadline") {
    return (
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          ডেডলাইন ছাড়া চ্যালেঞ্জ জমে না! একটা ডেডলাইন দাও, সময়মতো শেষ করলে +{XP_REWARDS.moduleOnTime} বোনাস XP।
        </p>
        <Button variant="outline" size="sm" asChild>
          <Link href={`/courses/${challenge.courseId}`}>Set deadlines</Link>
        </Button>
      </div>
    );
  }

  if (challenge.state === "overdue") {
    return (
      <p className="text-sm text-muted-foreground">
        <span className="font-medium text-warning">ডেডলাইন {-challenge.daysLeft} দিন আগে পার হয়ে গেছে 😬</span> বোনাস
        হাতছাড়া, কিন্তু প্রতিটা লেসনই গোনা হয়। এই সপ্তাহেই শেষ করে ফেলো।
      </p>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
      <span className="flex items-center gap-1.5 font-medium">
        <AlarmClockIcon className="size-4 text-primary" />
        {describeDaysLeft(challenge.daysLeft)}
      </span>
      <span className="text-muted-foreground">
        দিনে {challenge.lessonsPerDay}টা করে লেসন করলেই জয়
      </span>
      <span className="flex items-center gap-1.5 rounded-full bg-highlight px-2.5 py-0.5 text-xs font-semibold text-highlight-foreground">
        <GiftIcon className="size-3.5" />+{XP_REWARDS.moduleOnTime} XP অন-টাইম বোনাস
      </span>
    </div>
  );
}
