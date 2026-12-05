import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { AwardGallery } from "@/features/awards/components/award-gallery";
import { BadgeGrid } from "@/features/awards/components/badge-grid";
import { getAwards, getBadges } from "@/features/awards/queries";

export const metadata: Metadata = {
  title: "Awards",
};

export default async function AwardsPage() {
  const [badges, awards] = await Promise.all([getBadges(), getAwards()]);

  return (
    <>
      <PageHeader
        title="Trophy room"
        description="Badges for good habits, awards for every module and course you finish."
      />
      <div className="flex flex-col gap-8">
        <BadgeGrid badges={badges} />
        <AwardGallery awards={awards} />
      </div>
    </>
  );
}
