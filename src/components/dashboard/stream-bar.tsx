import { formatKg } from "@/lib/format";
import { streamVar, type StreamColor } from "@/lib/streams";

export interface StreamWeight {
  name: string;
  streamColor: StreamColor;
  kg: number;
}

/** Weight split by stream. The hidden sentence carries the same facts for screen readers. */
export function StreamBar({ items }: { items: StreamWeight[] }) {
  return (
    <div>
      <div className="flex h-2 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
        {items.map((item) => (
          <span
            key={item.name}
            style={{ flexGrow: item.kg, background: streamVar(item.streamColor) }}
          />
        ))}
      </div>
      <p className="sr-only">
        {items.map((item) => `${item.name} ${formatKg(item.kg)}`).join(", ")}
      </p>
    </div>
  );
}
