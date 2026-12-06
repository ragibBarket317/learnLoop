"use client";

import { startOfToday, toDateKey } from "@/lib/dates";
import { usePlan } from "../../hooks/use-plan";
import type { Plan } from "../../types";
import { ContextCard } from "./context-card";
import { MilestoneList } from "./milestone-list";
import { PlanLogPanel } from "./plan-log-panel";
import { PlanOverview } from "./plan-overview";

export function PlanWorkspace({ initialPlan }: { initialPlan: Plan }) {
  const { plan, ...actions } = usePlan(initialPlan);
  const today = toDateKey(startOfToday());

  return (
    <>
      <PlanOverview plan={plan} today={today} onChangePlan={actions.changePlan} />
      <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,24rem)]">
        <MilestoneList plan={plan} today={today} actions={actions} />
        <div className="flex flex-col gap-6">
          <ContextCard context={plan.context} onSave={(context) => actions.changePlan({ context })} />
          <PlanLogPanel logs={plan.logs} onAdd={actions.addLog} onDelete={actions.removeLog} />
        </div>
      </div>
    </>
  );
}
