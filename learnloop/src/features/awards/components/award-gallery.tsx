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
        Module and course awards
      </h2>

      {awards.length === 0 ? (
        <EmptyState
          icon={TrophyIcon}
          title="Your first award is one module away"
          description="Finish every lesson in a module to earn an award you can download and share."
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
