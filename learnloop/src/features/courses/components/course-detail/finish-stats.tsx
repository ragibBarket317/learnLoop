import { daysBetween, formatDate } from "@/lib/dates";
import { formatPace, type LearningPace } from "../../lib/predict-finish";
import { OverviewStat } from "./overview-stat";

type FinishStatsProps = {
  predictedDate: string | null;
  targetEndDate?: string;
  pace: LearningPace;
};

function describePace(pace: LearningPace) {
  const perDay = `দিনে ${formatPace(pace.lessonsPerDay)}টা লেসন`;
  if (pace.source === "recent") return `তোমার স্পিড: ${perDay}`;
  return `তোমার টার্গেট: ${perDay}`;
}

function describeTarget(predictedDate: string | null, targetEndDate: string) {
  if (!predictedDate) return undefined;

  const daysLate = daysBetween(targetEndDate, predictedDate);
  if (daysLate <= 0) return "এই স্পিডে একদম সময়মতো 👌";
  return `এই স্পিডে ${daysLate} দিন পিছিয়ে 🐢`;
}

export function FinishStats({ predictedDate, targetEndDate, pace }: FinishStatsProps) {
  return (
    <>
      <OverviewStat
        label="শেষ হবে আন্দাজে"
        value={predictedDate ? formatDate(predictedDate) : "শেষ!"}
        hint={predictedDate ? describePace(pace) : undefined}
      />
      <OverviewStat
        label="টার্গেট তারিখ"
        value={targetEndDate ? formatDate(targetEndDate) : "দেওয়া হয়নি"}
        hint={
          targetEndDate
            ? describeTarget(predictedDate, targetEndDate)
            : "তুমি যত জোরে, তারিখ তত কাছে"
        }
      />
    </>
  );
}
