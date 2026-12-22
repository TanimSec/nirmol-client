"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Field } from "@/components/forms/field";
import { FormMessage } from "@/components/forms/form-message";
import { SelectField } from "@/components/forms/select-field";
import { SubmitButton } from "@/components/forms/submit-button";
import { TextareaField } from "@/components/forms/textarea-field";
import { addKg } from "@/components/requests/weights";
import { Button } from "@/components/ui/button";
import { showFormError } from "@/lib/form-error";
import { formatKg } from "@/lib/format";
import { useApi, useSend } from "@/lib/use-api";
import type { Center } from "@/types/admin";
import type { RequestItem } from "@/types/request";

const NONE = "none";
const twoDecimals = (value: number) => Math.abs(value * 100 - Math.round(value * 100)) < 1e-6;
const kg = z.number("Enter the weight, or 0").min(0, "Enter 0 or more").refine(twoDecimals, "Use at most two decimals");

const schemaFor = (actualKg: number) =>
  z
    .object({
      recyclableKg: kg,
      nonRecyclableKg: kg,
      center: z.string(),
      notes: z.string().trim().max(500, "Use 500 characters or fewer"),
    })
    .refine((values) => addKg([values.recyclableKg, values.nonRecyclableKg]) === actualKg, {
      path: ["recyclableKg"],
      message: `Both weights must add up to ${formatKg(actualKg)}`,
    });

export function RecyclingForm({
  requestId,
  item,
  onDone,
}: {
  requestId: string;
  item: RequestItem;
  onDone: () => void;
}) {
  const send = useSend();
  const centers = useApi<Center[]>("/operator/centers");
  const { actualKg = 0, recycling } = item;
  const form = useForm({
    resolver: zodResolver(schemaFor(actualKg)),
    defaultValues: {
      recyclableKg: recycling.recyclableKg ?? NaN,
      nonRecyclableKg: recycling.nonRecyclableKg ?? NaN,
      center: recycling.center?.id ?? NONE,
      notes: recycling.notes ?? "",
    },
  });
  const { errors, isSubmitting } = form.formState;
  const accepting = (centers.data?.data ?? []).filter(
    ({ acceptedCategories }) => acceptedCategories.length === 0 || acceptedCategories.includes(item.category),
  );

  const submit = form.handleSubmit(async ({ center, notes, ...weights }) => {
    try {
      await send("PATCH", `/operator/requests/${requestId}/items/${item.id}/recycling`, {
        ...weights,
        center: center === NONE ? null : center,
        notes: notes || undefined,
      });
      onDone();
    } catch (error) {
      showFormError(form, error);
    }
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {errors.root && <FormMessage type="error">{errors.root.message}</FormMessage>}
      <div className="grid items-start gap-5 sm:grid-cols-2">
        <Field
          id={`recyclable-${item.id}`}
          label="Recyclable kg"
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          error={errors.recyclableKg?.message}
          {...form.register("recyclableKg", {
            valueAsNumber: true,
            // The rest is known, because both always add up to the weighed amount.
            onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
              const rest = addKg([actualKg, -event.target.valueAsNumber]);
              if (rest >= 0) form.setValue("nonRecyclableKg", rest, { shouldValidate: form.formState.isSubmitted });
            },
          })}
        />
        <Field
          id={`non-recyclable-${item.id}`}
          label="Not recyclable kg"
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          hint={`Both together: ${formatKg(actualKg)}`}
          error={errors.nonRecyclableKg?.message}
          {...form.register("nonRecyclableKg", { valueAsNumber: true })}
        />
        <div className="sm:col-span-2">
          <Controller
            control={form.control}
            name="center"
            render={({ field }) => (
              <SelectField
                id={`center-${item.id}`}
                label="Recycling center (optional)"
                placeholder={centers.isPending ? "Loading centers…" : "Choose a center"}
                disabled={centers.isPending}
                hint={centers.error ? "The centers could not be loaded. You can save without one." : undefined}
                value={field.value}
                onChange={field.onChange}
                error={errors.center?.message}
                options={[{ value: NONE, label: "No center" }, ...accepting.map(({ id, name }) => ({ value: id, label: name }))]}
              />
            )}
          />
        </div>
        <div className="sm:col-span-2">
          <TextareaField
            id={`notes-${item.id}`}
            label="Processing notes (optional)"
            maxLength={500}
            error={errors.notes?.message}
            {...form.register("notes")}
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <SubmitButton size="default" busy={isSubmitting} busyLabel="Saving…">
          Save as processed
        </SubmitButton>
        <Button type="button" variant="ghost" disabled={isSubmitting} onClick={onDone}>
          Close
        </Button>
      </div>
    </form>
  );
}
