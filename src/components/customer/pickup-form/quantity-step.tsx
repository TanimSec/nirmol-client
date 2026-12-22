import { Controller, useFormContext, useWatch } from "react-hook-form";
import { Field } from "@/components/forms/field";
import { FormMessage } from "@/components/forms/form-message";
import { ImageField } from "@/components/forms/image-field";
import { formatMoney } from "@/lib/format";
import { streamVar } from "@/lib/streams";
import type { Category } from "@/types/catalog";
import type { PickupValues } from "./schema";

export function QuantityStep({
  categories,
  onUploading,
}: {
  categories: Category[];
  onUploading: (busy: boolean) => void;
}) {
  const { control, register, formState } = useFormContext<PickupValues>();
  const items = useWatch({ control, name: "items" });
  const errors = formState.errors.items;
  const tooLight = formState.errors.root?.weight?.message;

  return (
    <div>
      <h2 className="text-xl">How much is there?</h2>
      <p className="mt-1.5 mb-5 max-w-[65ch] text-muted-foreground">
        A rough guess is fine. The operator weighs everything at pickup, and you pay for that weight.
      </p>
      {tooLight && (
        <div className="mb-5">
          <FormMessage type="error">{tooLight}</FormMessage>
        </div>
      )}
      <ul className="space-y-4">
        {items.map((item, index) => {
          const category = categories.find(({ id }) => id === item.category);
          if (!category) return null;
          return (
            <li key={item.category} className="flex gap-4 rounded-lg border bg-card p-4 sm:p-5">
              <span aria-hidden="true" className="w-1.5 shrink-0 rounded-full" style={{ background: streamVar(category.streamColor) }} />
              <fieldset className="min-w-0 flex-1">
                <legend className="mb-4 font-medium">
                  {category.name}{" "}
                  <span className="tnum font-normal text-muted-foreground">{formatMoney(category.pricePerKg)}/kg</span>
                </legend>
                <div className="grid items-start gap-5 md:grid-cols-[11rem_1fr]">
                  <Field
                    id={`kg-${index}`}
                    label="Weight in kg"
                    type="number"
                    inputMode="decimal"
                    min={0.1}
                    step="any"
                    error={errors?.[index]?.estimatedKg?.message}
                    {...register(`items.${index}.estimatedKg`, { valueAsNumber: true })}
                  />
                  <Field
                    id={`description-${index}`}
                    label="Description (optional)"
                    placeholder="For example: two boxes of old notebooks"
                    maxLength={300}
                    error={errors?.[index]?.description?.message}
                    {...register(`items.${index}.description`)}
                  />
                </div>
                <div className="mt-5">
                  <Controller
                    control={control}
                    name={`items.${index}.wasteImage`}
                    render={({ field }) => (
                      <ImageField
                        id={`photo-${index}`}
                        label="Photo of the waste (optional)"
                        purpose="waste"
                        value={field.value}
                        onChange={field.onChange}
                        onBusyChange={onUploading}
                      />
                    )}
                  />
                </div>
              </fieldset>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
