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
      toast.success("Plan copied", { description: "Paste it at the start of a new chat." });
    } catch {
      toast.error("Couldn't copy. Your browser blocked the clipboard.");
    }
  }

  return (
    <Button variant="outline" onClick={handleCopy}>
      <ClipboardCopyIcon />
      Copy for new chat
    </Button>
  );
}
