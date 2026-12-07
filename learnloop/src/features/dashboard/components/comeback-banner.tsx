import Link from "next/link";
import { HeartHandshakeIcon, ShieldIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { ComebackState } from "../types";

type ComebackBannerProps = {
  state: ComebackState;
  streak: number;
  href: string;
};

function describeGap(missedDays: number) {
  return missedDays >= 7 ? "এক সপ্তাহেরও বেশি" : `${missedDays} দিন`;
}

function getCopy(state: NonNullable<ComebackState>, streak: number) {
  if (state.kind === "never_miss_twice") {
    return {
      title: "একদিন মিস? চলে। দুইদিন? নো ওয়ে! 🙅",
      body:
        streak > 0
          ? `গতকাল ফাঁকি গেছে, সমস্যা নেই। আজ টার্গেট পূরণ করলেই তোমার ${streak} দিনের স্ট্রিক বেঁচে যাবে।`
          : "গতকাল ফাঁকি গেছে, সমস্যা নেই। কিন্তু পরপর দুইদিন মিস করলেই অভ্যাস পালিয়ে যায়। আজ একটা লেসন, ব্যস।",
    };
  }

  return {
    title: "ফিরে এসেছ! কোর্সটা তোমাকে খুব মিস করছিল 🥹",
    body: `${describeGap(state.missedDays)} দেখা নেই! মোটিভেশন দুই-তিন দিনেই পালায়, এটা একদম স্বাভাবিক। ওর অপেক্ষা না করে শুধু ১০ মিনিট দাও, একটা লেসন।`,
  };
}

export function ComebackBanner({ state, streak, href }: ComebackBannerProps) {
  if (!state) return null;

  const { title, body } = getCopy(state, streak);
  const Icon = state.kind === "never_miss_twice" ? ShieldIcon : HeartHandshakeIcon;

  return (
    <section
      aria-label={title}
      className="mb-4 flex flex-col gap-4 rounded-xl border border-primary/30 bg-primary/5 p-5 sm:flex-row sm:items-center"
    >
      <Icon className="size-8 shrink-0 text-primary" />
      <div className="flex flex-1 flex-col gap-1">
        <h2 className="font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">{body}</p>
      </div>
      <Button asChild>
        <Link href={href}>Start a lesson</Link>
      </Button>
    </section>
  );
}
