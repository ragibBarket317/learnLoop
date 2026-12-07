import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { AwardGallery } from "@/features/awards/components/award-gallery";
import { BadgeGrid } from "@/features/awards/components/badge-grid";
import { getAwards, getBadges } from "@/features/awards/queries";

export const metadata: Metadata = {
  title: "ট্রফি",
};

export default async function AwardsPage() {
  const [badges, awards] = await Promise.all([getBadges(), getAwards()]);

  return (
    <>
      <PageHeader
        title="ট্রফি রুম 🏆"
        description="ভালো অভ্যাসের জন্য ব্যাজ, আর প্রতিটা মডিউল-কোর্স শেষ করার জন্য ট্রফি।"
      />
      <div className="flex flex-col gap-8">
        <BadgeGrid badges={badges} />
        <AwardGallery awards={awards} />
      </div>
    </>
  );
}
