import type { Metadata } from "next";
import Link from "next/link";
import { PlusIcon } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { PlanList } from "@/features/plans/components/plan-list/plan-list";
import { getPlans } from "@/features/plans/queries";

export const metadata: Metadata = {
  title: "Plans",
};

export default async function PlansPage() {
  const plans = await getPlans();

  return (
    <>
      <PageHeader
        title="Plans"
        description="Long-term goals that outlive any one chat: milestones, tasks and the reasons behind them."
        actions={
          <Button asChild>
            <Link href="/plans/new">
              <PlusIcon />
              New plan
            </Link>
          </Button>
        }
      />
      <PlanList plans={plans} />
    </>
  );
}
