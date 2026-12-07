"use client";

import { useState } from "react";
import { PlusIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getErrorMessage } from "@/lib/api-client";
import type { PlanActions } from "../../hooks/use-plan";
import { getCurrentMilestone } from "../../lib/plan-progress";
import type { Plan } from "../../types";
import { MilestoneItem } from "./milestone-item";

type MilestoneListProps = {
  plan: Plan;
  today: string;
  actions: PlanActions;
};

export function MilestoneList({ plan, today, actions }: MilestoneListProps) {
  const current = getCurrentMilestone(plan);
  const [newTitle, setNewTitle] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  async function handleAdd(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!newTitle.trim()) return;

    setIsAdding(true);
    try {
      await actions.addMilestone(newTitle.trim());
      setNewTitle("");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsAdding(false);
    }
  }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">মাইলস্টোনগুলো 🚩</h2>
      <ol className="flex flex-col gap-3">
        {plan.milestones.map((milestone, index) => (
          <MilestoneItem
            key={milestone.id}
            milestone={milestone}
            number={index + 1}
            isCurrent={milestone.id === current?.id}
            today={today}
            actions={actions}
          />
        ))}
      </ol>
      <form onSubmit={handleAdd} className="flex gap-2">
        <Input
          value={newTitle}
          onChange={(event) => setNewTitle(event.target.value)}
          placeholder="একটা মাইলস্টোন যোগ করো"
          aria-label="নতুন মাইলস্টোন"
        />
        <Button type="submit" variant="outline" disabled={isAdding || !newTitle.trim()}>
          <PlusIcon />
          Add
        </Button>
      </form>
    </section>
  );
}
