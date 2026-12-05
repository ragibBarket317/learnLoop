"use client";

import { useRef } from "react";

import type { Award } from "../types";
import { AwardCard } from "./award-card";
import { DownloadAwardButton } from "./download-award-button";

type AwardGalleryItemProps = {
  award: Award;
};

export function AwardGalleryItem({ award }: AwardGalleryItemProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <li className="flex flex-col gap-2">
      <AwardCard
        ref={cardRef}
        type={award.type}
        title={award.title}
        courseTitle={award.courseTitle}
        lessonsCount={award.lessonsCount}
        daysTaken={award.daysTaken}
        earnedAt={award.earnedAt}
      />
      <div className="flex justify-end">
        <DownloadAwardButton targetRef={cardRef} fileName={`${award.title}.png`} variant="ghost" />
      </div>
    </li>
  );
}
