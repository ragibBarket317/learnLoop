"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import type { WeeklyTotal } from "../lib/build-weekly-totals";
import { ChartCard } from "./chart-card";
import { chartTooltipStyle } from "./chart-styles";

type WeeklyLessonsChartProps = {
  data: WeeklyTotal[];
};

export function WeeklyLessonsChart({ data }: WeeklyLessonsChartProps) {
  return (
    <ChartCard title="Lessons per week">
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ left: -24, right: 8 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis dataKey="week" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis allowDecimals={false} tickLine={false} axisLine={false} fontSize={12} />
          <Tooltip cursor={{ fill: "var(--muted)" }} {...chartTooltipStyle} />
          <Bar dataKey="lessons" name="Lessons" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
