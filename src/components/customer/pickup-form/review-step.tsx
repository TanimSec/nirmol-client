import { useFormContext, useWatch } from "react-hook-form";
import { Facts } from "@/components/dashboard/facts";
import { formatSlot } from "@/lib/dates";
import { estimateFee } from "@/lib/fee";
import { formatDate, formatKg, formatMoney } from "@/lib/format";
import { streamVar } from "@/lib/streams";
import type { Area, Category } from "@/types/catalog";
import type { PickupValues } from "./schema";

export function ReviewStep({ categories, areas }: { categories: Category[]; areas: Area[] }) {
  const { control } = useFormContext<PickupValues>();
  const [items, pickup] = useWatch({ control, name: ["items", "pickup"] });
  const area = areas.find(({ id }) => id === pickup.area);
  const lines = items.flatMap((item) => {
    const category = categories.find(({ id }) => id === item.category);
    return category ? [{ ...item, category, kg: item.estimatedKg, pricePerKg: category.pricePerKg }] : [];
  });

  return (
    <div>
      <h2 className="text-xl">Check your request</h2>
      <p className="mt-1.5 mb-5 max-w-[65ch] text-muted-foreground">
        The fee is an estimate. You pay online after the operator has weighed your waste.
      </p>
      <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="overflow-hidden rounded-lg border bg-card">
          <ul className="divide-y">
            {lines.map((line) => (
              <li key={line.category.id} className="flex gap-4 p-4">
                <span aria-hidden="true" className="w-1.5 shrink-0 rounded-full" style={{ background: streamVar(line.category.streamColor) }} />
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{line.category.name}</p>
                  <p className="tnum text-[0.9375rem] text-muted-foreground">
                    {formatKg(line.kg)} at {formatMoney(line.pricePerKg)}/kg
                  </p>
                  {line.description && <p className="mt-1 break-words">{line.description}</p>}
                </div>
                <p className="tnum font-semibold">{formatMoney(estimateFee([line]))}</p>
              </li>
            ))}
          </ul>
          <p className="tnum flex items-baseline justify-between gap-4 border-t bg-ground p-4 text-lg font-semibold">
            Estimated fee <span className="text-2xl">{formatMoney(estimateFee(lines))}</span>
          </p>
        </div>
        <div className="rounded-lg border bg-card p-5">
          <Facts
            items={[
              { label: "Pickup address", value: `${pickup.address}, ${area?.name}, ${area?.city}` },
              { label: "Preferred date and time", value: `${formatDate(pickup.preferredDate)}, ${formatSlot(pickup.preferredSlot)}` },
              { label: "Instructions", value: pickup.instructions },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
