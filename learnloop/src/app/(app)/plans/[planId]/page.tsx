import { notFound } from "next/navigation";

import { PlanWorkspace } from "@/features/plans/components/plan-detail/plan-workspace";
import { getPlanById } from "@/features/plans/queries";

export default async function PlanDetailPage({ params }: PageProps<"/plans/[planId]">) {
  const { planId } = await params;
  const plan = await getPlanById(planId);

  if (!plan) notFound();

  return <PlanWorkspace initialPlan={plan} />;
}
