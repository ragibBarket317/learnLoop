import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { PlanCreateForm } from "@/features/plans/components/plan-create/plan-create-form";

export const metadata: Metadata = {
  title: "নতুন প্ল্যান",
};

export default function NewPlanPage() {
  return (
    <>
      <PageHeader
        title="নতুন প্ল্যান বানাও 🗺️"
        description="রোডম্যাপটা একবার লিখে ফেলো। এখানে ট্র্যাক করো, আর যেকোনো চ্যাটে Claude সেটা ধরে নেবে।"
      />
      <PlanCreateForm />
    </>
  );
}
