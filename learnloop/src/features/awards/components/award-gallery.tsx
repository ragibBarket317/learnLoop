import { TrophyIcon } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import type { Award } from "../types";
import { AwardGalleryItem } from "./award-gallery-item";

type AwardGalleryProps = {
  awards: Award[];
};

export function AwardGallery({ awards }: AwardGalleryProps) {
  return (
    <section aria-labelledby="awards-title">
      <h2 id="awards-title" className="mb-3 text-lg font-semibold">
        মডিউল আর কোর্সের ট্রফি
      </h2>

      {awards.length === 0 ? (
        <EmptyState
          icon={TrophyIcon}
          title="প্রথম ট্রফি মাত্র একটা মডিউল দূরে 🏃"
          description="একটা মডিউলের সব লেসন শেষ করো, ডাউনলোড করে সবাইকে দেখানোর মতো একটা ট্রফি পাবে।"
        />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {awards.map((award) => (
            <AwardGalleryItem key={award.id} award={award} />
          ))}
        </ul>
      )}
    </section>
  );
}
