import Link from "next/link";
import { MapIcon } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import type { Plan } from "../../types";
import { PlanCard } from "./plan-card";

export function PlanList({ plans }: { plans: Plan[] }) {
  if (plans.length === 0) {
    return (
      <EmptyState
        icon={MapIcon}
        title="এখনো কোনো প্ল্যান নেই 🤷"
        description="রোডম্যাপটা এখানে রাখো, যাতে লম্বা চ্যাটের ভিড়ে হারিয়ে না যায়। নিজে লেখো, অথবা Claude-কে বলো ঠিক করা প্ল্যানটা সেভ করে দিতে।"
        action={
          <Button asChild>
            <Link href="/plans/new">Create plan</Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {plans.map((plan) => (
        <PlanCard key={plan.id} plan={plan} />
      ))}
    </div>
  );
}
