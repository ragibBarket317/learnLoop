"use client";

import { ClipboardCopyIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { describePlan } from "../../lib/describe-plan";
import type { Plan } from "../../types";

type CopyForChatButtonProps = {
  plan: Plan;
  today: string;
};

/** For chats without the LearnLoop connector: paste this at the start of a new chat. */
export function CopyForChatButton({ plan, today }: CopyForChatButtonProps) {
  async function handleCopy() {
    const text = `Here is my current plan. Continue from here.\n\n${describePlan(plan, today)}`;

    try {
      await navigator.clipboard.writeText(text);
      toast.success("প্ল্যান কপি হলো 📋", { description: "নতুন চ্যাটের শুরুতে পেস্ট করে দাও।" });
    } catch {
      toast.error("কপি হলো না। ব্রাউজার ক্লিপবোর্ড আটকে দিয়েছে 😤");
    }
  }

  return (
    <Button variant="outline" onClick={handleCopy}>
      <ClipboardCopyIcon />
      Copy for a new chat
    </Button>
  );
}
