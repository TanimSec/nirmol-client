import { ProcessingBadge } from "@/components/dashboard/status-badge";
import { formatDate } from "@/lib/format";
import { streamVar } from "@/lib/streams";
import type { CollectionRequest } from "@/types/request";
import { RecyclingBar } from "./recycling-bar";
import { addKg } from "./weights";

/** What happened to the waste after payment. */
export function RecyclingSummary({ items }: Pick<CollectionRequest, "items">) {
  const processed = items.filter((item) => item.recycling.status === "PROCESSED");
  const sum = (field: "recyclableKg" | "nonRecyclableKg") =>
    addKg(processed.map((item) => item.recycling[field] ?? 0));

  return (
    <div className="space-y-5">
      {processed.length > 0 ? (
        <RecyclingBar recyclableKg={sum("recyclableKg")} nonRecyclableKg={sum("nonRecyclableKg")} />
      ) : (
        <p className="text-muted-foreground">
          The result appears here once the operator has sorted the waste.
        </p>
      )}
      <ul className="divide-y border-t">
        {items.map(({ id, name, streamColor, recycling }) => (
          <li key={id} className="space-y-1.5 py-3.5 last:pb-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-2.5 font-medium">
                <span aria-hidden="true" className="h-5 w-1.5 rounded-full" style={{ background: streamVar(streamColor) }} />
                {name}
              </p>
              <ProcessingBadge status={recycling.status} />
            </div>
            {recycling.status === "PROCESSED" && (
              <div className="tnum pl-4 text-[0.9375rem] text-muted-foreground">
                <p>
                  {recycling.recyclableKg} kg recyclable, {recycling.nonRecyclableKg} kg not recyclable
                </p>
                <p>
                  {recycling.center?.name ?? "No recycling center recorded"}
                  {recycling.processedAt && `, ${formatDate(recycling.processedAt)}`}
                </p>
                {recycling.notes && <p className="mt-1 break-words text-ink">{recycling.notes}</p>}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
