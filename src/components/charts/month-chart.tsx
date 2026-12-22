"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatMonth } from "@/lib/format";
import { ChartPanel } from "./chart-panel";

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
const tick = { fill: "var(--ink-muted)", fontSize: 13 };

/** One measure over the last twelve months. */
export function MonthChart({
  id,
  title,
  measure,
  data,
  format,
}: {
  id: string;
  title: string;
  measure: string;
  data: { month: string; value: number }[];
  format: (value: number) => string;
}) {
  return (
    <ChartPanel
      id={id}
      title={title}
      heads={["Month", measure]}
      rows={data.map((row) => [formatMonth(row.month), format(row.value)])}
      isEmpty={data.every((row) => row.value === 0)}
    >
      <div className="h-64" role="img" aria-label={`${title}. Use "Show table" for the exact values.`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 0, bottom: 0, left: -8 }} accessibilityLayer={false}>
            <CartesianGrid vertical={false} stroke="var(--line)" />
            <XAxis
              dataKey="month"
              tickFormatter={(month: string) => formatMonth(month).split(" ")[0]}
              tick={tick}
              tickLine={false}
              axisLine={{ stroke: "var(--line-strong)" }}
              interval="preserveStartEnd"
              minTickGap={6}
            />
            <YAxis tickFormatter={(value: number) => compact.format(value)} tick={tick} tickLine={false} axisLine={false} width={48} allowDecimals={false} />
            <Tooltip
              cursor={{ fill: "var(--wash)" }}
              content={({ active, payload }) => {
                const row = payload?.[0]?.payload as { month: string; value: number } | undefined;
                if (!active || !row) return null;
                return (
                  <div className="rounded-md border bg-card px-3 py-2 text-sm shadow-md">
                    <p className="text-muted-foreground">{formatMonth(row.month)}</p>
                    <p className="tnum font-semibold">{format(row.value)}</p>
                  </div>
                );
              }}
            />
            <Bar dataKey="value" fill="var(--forest)" maxBarSize={24} radius={[4, 4, 0, 0]} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartPanel>
  );
}
