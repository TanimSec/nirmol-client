import { REQUEST_STATUSES, type RequestStatus } from "@/types/request";
import { requestStatusLabel } from "./status-badge";

/** One hue, because length already carries the count. */
export function StatusOverview({ counts }: { counts: Record<RequestStatus, number> }) {
  const max = Math.max(1, ...Object.values(counts));

  return (
    <ul className="space-y-3">
      {REQUEST_STATUSES.map((status) => (
        <li key={status} className="grid grid-cols-[8.75rem_1fr_1.5rem] items-center gap-3 text-[0.9375rem]">
          <span className={counts[status] ? "" : "text-muted-foreground"}>
            {requestStatusLabel(status)}
          </span>
          <span className="h-2.5 rounded-r-sm bg-wash" aria-hidden="true">
            <span
              className="block h-full rounded-r-sm bg-forest"
              style={{ width: `${(counts[status] / max) * 100}%` }}
            />
          </span>
          <span className="tnum text-right font-mono text-sm">{counts[status]}</span>
        </li>
      ))}
    </ul>
  );
}
