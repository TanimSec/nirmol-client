import Image from "next/image";
import { estimateFee } from "@/lib/fee";
import { formatKg, formatMoney } from "@/lib/format";
import { streamVar } from "@/lib/streams";
import type { CollectionRequest } from "@/types/request";
import { weightOf } from "./weights";

/** Every category with both weights, its saved price and the fee, like a receipt. */
export function RequestItems({ request }: { request: CollectionRequest }) {
  const { kg, isActual } = weightOf(request);
  // Nothing gets weighed after a rejection or a cancellation.
  const isClosed = request.status === "REJECTED" || request.status === "CANCELLED";
  return (
    <div>
      <ul className="divide-y">
        {request.items.map((item) => (
          <li key={item.id} className="flex gap-4 px-4 py-4 sm:px-5">
            <span
              aria-hidden="true"
              className="w-1.5 shrink-0 rounded-full"
              style={{ background: streamVar(item.streamColor) }}
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <p className="font-medium">{item.name}</p>
                <p className="tnum font-semibold">
                  {formatMoney(estimateFee([{ kg: item.actualKg ?? item.estimatedKg, pricePerKg: item.unitPrice }]))}
                </p>
              </div>
              <dl className="tnum mt-1 flex flex-wrap gap-x-5 gap-y-0.5 text-[0.9375rem] text-muted-foreground">
                <div className="flex gap-1.5">
                  <dt>Price</dt>
                  <dd>{formatMoney(item.unitPrice)}/kg</dd>
                </div>
                <div className="flex gap-1.5">
                  <dt>Estimated</dt>
                  <dd>{formatKg(item.estimatedKg)}</dd>
                </div>
                <div className="flex gap-1.5">
                  <dt>Weighed</dt>
                  <dd className={item.actualKg === undefined ? "" : "font-medium text-ink"}>
                    {item.actualKg === undefined ? (isClosed ? "no" : "not yet") : formatKg(item.actualKg)}
                  </dd>
                </div>
              </dl>
              {item.description && <p className="mt-2 break-words">{item.description}</p>}
            </div>
            {item.wasteImage && (
              <a href={item.wasteImage} target="_blank" rel="noreferrer" className="shrink-0">
                <Image
                  src={item.wasteImage}
                  alt={`Photo of the ${item.name.toLowerCase()} waste, opens full size`}
                  width={88}
                  height={66}
                  className="h-16.5 w-22 rounded-md border object-cover"
                />
              </a>
            )}
          </li>
        ))}
      </ul>
      <dl className="tnum space-y-1.5 border-t bg-ground px-4 py-4 sm:px-5">
        <div className="flex justify-between gap-4 text-muted-foreground">
          <dt>{isActual ? "Weighed in total" : "Estimated in total"}</dt>
          <dd>{formatKg(kg)}</dd>
        </div>
        <div className="flex justify-between gap-4 text-muted-foreground">
          <dt>Estimated fee</dt>
          <dd>{formatMoney(request.estimatedFee)}</dd>
        </div>
        <div className="flex justify-between gap-4 text-lg font-semibold">
          <dt>Final fee</dt>
          <dd>{request.finalFee === undefined ? (isClosed ? "none" : "after weighing") : formatMoney(request.finalFee)}</dd>
        </div>
      </dl>
    </div>
  );
}
