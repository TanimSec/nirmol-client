export interface Stat {
  label: string;
  value: string;
}

/** Equal cells that share borders, so six figures read as one summary. */
export function StatGrid({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse justify-end gap-1.5 bg-card p-4 sm:p-5">
          <dt className="text-[0.9375rem] leading-snug text-muted-foreground">{stat.label}</dt>
          <dd className="tnum text-[1.375rem] leading-none font-semibold tracking-tight sm:text-[1.75rem]">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
