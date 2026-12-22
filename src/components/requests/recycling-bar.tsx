import { formatKg } from "@/lib/format";

/** One weight split into recyclable and not recyclable, with both amounts written out. */
export function RecyclingBar({ recyclableKg, nonRecyclableKg }: { recyclableKg: number; nonRecyclableKg: number }) {
  const total = recyclableKg + nonRecyclableKg;
  const share = total > 0 ? Math.round((recyclableKg / total) * 100) : 0;
  return (
    <div>
      <div className="flex h-3 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
        {recyclableKg > 0 && <span className="bg-forest" style={{ flexGrow: recyclableKg }} />}
        {nonRecyclableKg > 0 && <span className="bg-line-strong" style={{ flexGrow: nonRecyclableKg }} />}
      </div>
      <dl className="tnum mt-2.5 flex flex-wrap justify-between gap-x-6 gap-y-1 text-[0.9375rem]">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-forest" />
          <dt>Recyclable</dt>
          <dd className="font-semibold">
            {formatKg(recyclableKg)}
            {total > 0 && ` (${share}%)`}
          </dd>
        </div>
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-line-strong" />
          <dt>Not recyclable</dt>
          <dd className="font-semibold">{formatKg(nonRecyclableKg)}</dd>
        </div>
      </dl>
    </div>
  );
}
