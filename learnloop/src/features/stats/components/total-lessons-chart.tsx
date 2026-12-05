"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import type { WeeklyTotal } from "../lib/build-weekly-totals";
import { ChartCard } from "./chart-card";
import { chartTooltipStyle } from "./chart-styles";

type TotalLessonsChartProps = {
  data: WeeklyTotal[];
};

export function TotalLessonsChart({ data }: TotalLessonsChartProps) {
  return (
    <ChartCard title="Lessons finished over time">
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data} margin={{ left: -24, right: 8 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis dataKey="week" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis allowDecimals={false} tickLine={false} axisLine={false} fontSize={12} />
          <Tooltip {...chartTooltipStyle} />
          <Area
            type="monotone"
            dataKey="totalLessons"
            name="Total lessons"
            stroke="var(--chart-2)"
            strokeWidth={2.5}
            fill="var(--chart-2)"
            fillOpacity={0.12}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
