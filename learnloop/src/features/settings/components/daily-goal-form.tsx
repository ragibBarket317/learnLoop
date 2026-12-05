"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { updateProfile } from "../api";
import { DAILY_GOAL_OPTIONS } from "../constants";
import { useSave } from "../hooks/use-save";

type DailyGoalFormProps = {
  dailyGoal: number;
};

export function DailyGoalForm({ dailyGoal }: DailyGoalFormProps) {
  const [goal, setGoal] = useState(dailyGoal);
  const { save, isSaving } = useSave();

  function handleSave() {
    save(
      () => updateProfile({ dailyGoal: goal }),
      `Daily goal set to ${goal} ${goal === 1 ? "lesson" : "lessons"}`,
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm font-medium" id="daily-goal-label">
        Lessons per day
      </p>
      <div role="radiogroup" aria-labelledby="daily-goal-label" className="flex flex-wrap gap-2">
        {DAILY_GOAL_OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={goal === option}
            onClick={() => setGoal(option)}
            className={cn(
              "flex size-12 items-center justify-center rounded-lg border font-display text-lg font-bold transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40",
              goal === option
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card hover:bg-accent",
            )}
          >
            {option}
          </button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        Your streak grows on days you reach this goal. Start small, you can raise it later.
      </p>
      <Button onClick={handleSave} className="self-end" disabled={isSaving}>
        {isSaving ? "Saving" : "Save goal"}
      </Button>
    </div>
  );
}
