import type { Badge } from "../types";
import { BadgeTile } from "./badge-tile";

type BadgeGridProps = {
  badges: Badge[];
};

export function BadgeGrid({ badges }: BadgeGridProps) {
  const earnedCount = badges.filter((badge) => badge.earnedAt).length;

  return (
    <section aria-labelledby="badges-title">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 id="badges-title" className="text-lg font-semibold">
          ব্যাজ
        </h2>
        <p className="text-sm text-muted-foreground">
          {badges.length}টার মধ্যে {earnedCount}টা পকেটে
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {badges.map((badge) => (
          <BadgeTile key={badge.key} badge={badge} />
        ))}
      </ul>
    </section>
  );
}
