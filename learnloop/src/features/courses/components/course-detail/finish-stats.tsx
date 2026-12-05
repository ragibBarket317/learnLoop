import { daysBetween, formatDate } from "@/lib/dates";
import { formatPace, type LearningPace } from "../../lib/predict-finish";
import { OverviewStat } from "./overview-stat";

type FinishStatsProps = {
  predictedDate: string | null;
  targetEndDate?: string;
  pace: LearningPace;
};

function describePace(pace: LearningPace) {
  const perDay = `${formatPace(pace.lessonsPerDay)} lessons/day`;
  if (pace.source === "recent") return `Your pace: ${perDay}`;
  return `Your daily goal: ${perDay}`;
}

function describeTarget(predictedDate: string | null, targetEndDate: string) {
  if (!predictedDate) return undefined;

  const daysLate = daysBetween(targetEndDate, predictedDate);
  if (daysLate <= 0) return "On track at your pace";
  return `${daysLate} days behind at your pace`;
}

export function FinishStats({ predictedDate, targetEndDate, pace }: FinishStatsProps) {
  return (
    <>
      <OverviewStat
        label="Expected finish"
        value={predictedDate ? formatDate(predictedDate) : "Finished"}
        hint={predictedDate ? describePace(pace) : undefined}
      />
      <OverviewStat
        label="Target end"
        value={targetEndDate ? formatDate(targetEndDate) : "Not set"}
        hint={
          targetEndDate
            ? describeTarget(predictedDate, targetEndDate)
            : "Expected date moves with your pace"
        }
      />
    </>
  );
}
