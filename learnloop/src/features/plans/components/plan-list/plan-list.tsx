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
        title="No plans yet"
        description="Save a roadmap here so it doesn't get lost in a long chat. Write it yourself, or ask Claude to save the plan you agreed on."
        action={
          <Button asChild>
            <Link href="/plans/new">Create a plan</Link>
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
