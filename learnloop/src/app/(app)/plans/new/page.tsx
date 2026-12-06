import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { PlanCreateForm } from "@/features/plans/components/plan-create/plan-create-form";

export const metadata: Metadata = {
  title: "New plan",
};

export default function NewPlanPage() {
  return (
    <>
      <PageHeader
        title="New plan"
        description="Write the roadmap once. Track it here, and let Claude pick it up in any chat."
      />
      <PlanCreateForm />
    </>
  );
}
