import { CheckIcon } from "lucide-react";
import Image from "next/image";
import { useFieldArray, useFormContext } from "react-hook-form";
import { formatMoney } from "@/lib/format";
import { streamVar } from "@/lib/streams";
import type { Category } from "@/types/catalog";
import type { PickupValues } from "./schema";

export function CategoryStep({ categories }: { categories: Category[] }) {
  const { control, formState, clearErrors } = useFormContext<PickupValues>();
  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const error = formState.errors.items?.root?.message ?? formState.errors.items?.message;

  function toggle(category: Category) {
    const index = fields.findIndex((item) => item.category === category.id);
    if (index >= 0) return remove(index);
    clearErrors("items");
    // NaN is what an empty number field holds.
    append({ category: category.id, estimatedKg: NaN, description: "" }, { shouldFocus: false });
  }

  return (
    <fieldset>
      <legend className="text-xl font-semibold">What should we collect?</legend>
      <p className="mt-1.5 mb-5 text-muted-foreground">Choose one or more. Keep each category in its own bag.</p>
      {error && (
        <p role="alert" className="mb-4 text-bad">
          {error}
        </p>
      )}
      <ul className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">
        {categories.map((category) => {
          const isChosen = fields.some((item) => item.category === category.id);
          return (
            <li key={category.id}>
              <label
                className={`flex h-full cursor-pointer items-stretch overflow-hidden rounded-lg border bg-card transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest ${isChosen ? "border-forest ring-1 ring-forest" : "hover:border-input"}`}
              >
                <input type="checkbox" className="sr-only" checked={isChosen} onChange={() => toggle(category)} />
                <Image src={category.image} alt="" width={96} height={96} className="w-24 shrink-0 object-cover" />
                <span aria-hidden="true" className="w-1.5 shrink-0" style={{ background: streamVar(category.streamColor) }} />
                <span className="min-w-0 flex-1 p-3.5">
                  <span className="flex items-start justify-between gap-2">
                    <span className="font-medium">{category.name}</span>
                    <span
                      aria-hidden="true"
                      className={`grid size-6 shrink-0 place-items-center rounded-md border ${isChosen ? "border-forest bg-forest text-ground" : "border-input"}`}
                    >
                      {isChosen && <CheckIcon className="size-4" strokeWidth={3} />}
                    </span>
                  </span>
                  <span className="tnum block text-[0.9375rem]">{formatMoney(category.pricePerKg)}/kg</span>
                  <span className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {category.acceptedExamples.slice(0, 3).join(", ") || category.description}
                  </span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
