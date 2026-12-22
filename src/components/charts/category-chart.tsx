"use client";

import { formatKg } from "@/lib/format";
import { streamVar } from "@/lib/streams";
import type { CategoryWeight } from "@/types/stats";
import { ChartPanel } from "./chart-panel";

/** Weight per category. Each bar keeps its stream colour and carries its own name and value. */
export function CategoryChart({ id, title, data }: { id: string; title: string; data: CategoryWeight[] }) {
  const total = data.reduce((sum, row) => sum + row.collectedKg, 0);
  const max = Math.max(...data.map((row) => row.collectedKg), 0);
  const share = (kg: number) => `${Math.round((kg / total) * 100)}%`;
  return (
    <ChartPanel
      id={id}
      title={title}
      heads={["Category", "Collected", "Share", "Recyclable"]}
      rows={data.map((row) => [row.name, formatKg(row.collectedKg), share(row.collectedKg), formatKg(row.recyclableKg)])}
      isEmpty={total === 0}
    >
      <ul className="space-y-4">
        {data.map((row) => (
          <li key={row.id}>
            <div className="flex items-baseline justify-between gap-4 text-[0.9375rem]">
              <span>{row.name}</span>
              <span className="tnum">
                <span className="font-semibold">{formatKg(row.collectedKg)}</span>{" "}
                <span className="text-muted-foreground">{share(row.collectedKg)}</span>
              </span>
            </div>
            <div aria-hidden="true" className="mt-1.5 h-3 bg-wash">
              <div
                className="h-full rounded-r-sm"
                style={{ width: `${(row.collectedKg / max) * 100}%`, background: streamVar(row.streamColor) }}
              />
            </div>
          </li>
        ))}
      </ul>
    </ChartPanel>
  );
}
