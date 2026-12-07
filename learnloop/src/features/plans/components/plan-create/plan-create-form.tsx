"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getErrorMessage } from "@/lib/api-client";
import { createPlan } from "../../api";
import { parsePlanOutline } from "../../lib/parse-plan-outline";
import { createPlanSchema } from "../../schemas";
import { PlanOutlinePreview } from "./plan-outline-preview";

const OUTLINE_PLACEHOLDER = `# Phase 0 — Backend foundation (by 2027-01-15)
- PostgreSQL: JOIN, GROUP BY, index, transaction
- Docker + docker-compose
Gate: ERP schema and 10 report queries

# Phase 1 — Python for AI (by 2027-02-15)
- FastAPI + Pydantic
Gate: FastAPI CRUD with Postgres in Docker`;

export function PlanCreateForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [goal, setGoal] = useState("");
  const [context, setContext] = useState("");
  const [startDate, setStartDate] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [weeklyHours, setWeeklyHours] = useState("");
  const [outline, setOutline] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const milestones = parsePlanOutline(outline);
  const canSave = title.trim() !== "" && milestones.length > 0 && !isSaving;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave) return;

    const checked = createPlanSchema.safeParse({
      title,
      goal,
      context,
      startDate,
      targetDate,
      weeklyHours: weeklyHours ? Number(weeklyHours) : null,
      milestones,
    });

    if (!checked.success) {
      toast.error("প্ল্যানটা এখনো সেভ করা যাচ্ছে না 🤔", {
        description: checked.error.issues[0]?.message,
      });
      return;
    }

    setIsSaving(true);

    try {
      const { plan } = await createPlan(checked.data);
      toast.success("প্ল্যান সেভ হলো! 🗺️", { description: `${plan.milestones.length}টা মাইলস্টোন ট্র্যাক করার জন্য রেডি।` });
      router.push(`/plans/${plan.id}`);
    } catch (error) {
      toast.error(getErrorMessage(error));
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1fr_minmax(0,26rem)]">
      <div className="flex flex-col gap-6">
        <fieldset className="grid gap-4 rounded-xl border bg-card p-5 sm:grid-cols-3">
          <legend className="sr-only">Plan details</legend>

          <div className="flex flex-col gap-2 sm:col-span-3">
            <Label htmlFor="plan-title">Plan title</Label>
            <Input
              id="plan-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="AI ইঞ্জিনিয়ার হওয়ার রোডম্যাপ"
              required
            />
          </div>

          <div className="flex flex-col gap-2 sm:col-span-3">
            <Label htmlFor="plan-goal">Goal</Label>
            <Input
              id="plan-goal"
              value={goal}
              onChange={(event) => setGoal(event.target.value)}
              placeholder="জুলাই ২০২৭-এর মধ্যে Full-stack AI Engineer-এর চাকরি"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="plan-start">Start date</Label>
            <Input id="plan-start" type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="plan-target">Target date</Label>
            <Input id="plan-target" type="date" value={targetDate} onChange={(event) => setTargetDate(event.target.value)} />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="plan-hours">Hours per week</Label>
            <Input
              id="plan-hours"
              type="number"
              min={0}
              max={168}
              value={weeklyHours}
              onChange={(event) => setWeeklyHours(event.target.value)}
              placeholder="14"
            />
          </div>

          <div className="flex flex-col gap-2 sm:col-span-3">
            <Label htmlFor="plan-context">Context</Label>
            <Textarea
              id="plan-context"
              value={context}
              onChange={(event) => setContext(event.target.value)}
              placeholder="তোমার অবস্থা আর কেন এই প্ল্যান: এখনকার চাকরি, স্কিল, সীমাবদ্ধতা। Claude-এর নতুন চ্যাট আগে এটাই পড়বে।"
              className="min-h-28"
            />
          </div>
        </fieldset>

        <div className="flex flex-col gap-2 rounded-xl border bg-card p-5">
          <Label htmlFor="plan-outline">Milestones and tasks</Label>
          <p className="text-sm text-muted-foreground">
            মাইলস্টোন শুরু করো <code># নাম</code> দিয়ে (ডেডলাইন দিতে <code>(by 2027-01-15)</code>
            যোগ করো), প্রতিটা কাজ আলাদা লাইনে লেখো, আর সামনে এগোনোর শর্ত লেখো{" "}
            <code>Gate: ...</code> দিয়ে।
          </p>
          <Textarea
            id="plan-outline"
            value={outline}
            onChange={(event) => setOutline(event.target.value)}
            placeholder={OUTLINE_PLACEHOLDER}
            className="min-h-72 font-mono text-sm"
          />
        </div>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button type="submit" disabled={!canSave}>
            {isSaving ? "Saving" : "Save plan"}
          </Button>
        </div>
      </div>
      <PlanOutlinePreview milestones={milestones} />
    </form>
  );
}
