import type { Metadata } from "next";
import Link from "next/link";
import { PlusIcon } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { PlanList } from "@/features/plans/components/plan-list/plan-list";
import { getPlans } from "@/features/plans/queries";

export const metadata: Metadata = {
  title: "প্ল্যান",
};

export default async function PlansPage() {
  const plans = await getPlans();

  return (
    <>
      <PageHeader
        title="আমার প্ল্যানগুলো"
        description="লম্বা দৌড়ের লক্ষ্যগুলো, যা কোনো একটা চ্যাটে হারিয়ে যায় না: মাইলস্টোন, কাজ আর তার পেছনের কারণ।"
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
