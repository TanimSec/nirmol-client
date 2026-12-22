"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { Field } from "@/components/forms/field";
import { FormMessage } from "@/components/forms/form-message";
import { ImageField } from "@/components/forms/image-field";
import { SubmitButton } from "@/components/forms/submit-button";
import { TextareaField } from "@/components/forms/textarea-field";
import { dayInDhaka, today } from "@/lib/dates";
import { estimateFee } from "@/lib/fee";
import { showFormError } from "@/lib/form-error";
import { formatKg, formatMoney } from "@/lib/format";
import { streamVar } from "@/lib/streams";
import { useSend } from "@/lib/use-api";
import type { CollectionRequest } from "@/types/request";

const twoDecimals = (value: number) => Math.abs(value * 100 - Math.round(value * 100)) < 1e-6;

const schema = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      actualKg: z
        .number("Enter the weight, or 0")
        .min(0, "Enter 0 or more")
        .max(10_000, "Enter 10,000 kg or less")
        .refine(twoDecimals, "Use at most two decimals"),
    }),
  ),
  date: z
    .string()
    .min(1, "Choose a date")
    .refine((day) => day <= today(), "The collection date cannot be in the future"),
  proofImage: z.string().optional(),
  notes: z.string().trim().max(500, "Use 500 characters or fewer"),
});

/** The operator enters weights only. Prices were fixed on the day of the request, and Express calculates the fee. */
export function CollectForm({ request }: { request: CollectionRequest }) {
  const send = useSend();
  const [uploading, setUploading] = useState(false);
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      items: request.items.map((item) => ({ id: item.id, actualKg: NaN })),
      date: today(),
      proofImage: undefined as string | undefined,
      notes: "",
    },
  });
  const { errors, isSubmitting } = form.formState;
  const items = useWatch({ control: form.control, name: "items" });
  const preview = estimateFee(
    request.items.map((item, index) => ({ kg: items[index]?.actualKg || 0, pricePerKg: item.unitPrice })),
  );

  const submit = form.handleSubmit(async ({ notes, ...values }) => {
    try {
      await send("PATCH", `/operator/requests/${request.id}/collect`, { ...values, notes: notes || undefined });
    } catch (error) {
      showFormError(form, error);
    }
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      {errors.root && <FormMessage type="error">{errors.root.message}</FormMessage>}
      <ul className="divide-y border-y">
        {request.items.map((item, index) => (
          <li key={item.id} className="flex flex-wrap items-start gap-x-4 gap-y-3 py-4">
            <span aria-hidden="true" className="w-1.5 self-stretch rounded-full" style={{ background: streamVar(item.streamColor) }} />
            <div className="min-w-40 flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="tnum text-[0.9375rem] text-muted-foreground">
                Estimated {formatKg(item.estimatedKg)}, {formatMoney(item.unitPrice)}/kg
              </p>
            </div>
            <div className="w-full sm:w-44">
              <Field
                id={`actual-${index}`}
                label={`Actual ${item.name.toLowerCase()} in kg`}
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                error={errors.items?.[index]?.actualKg?.message}
                {...form.register(`items.${index}.actualKg`, { valueAsNumber: true })}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="flex items-baseline justify-between gap-4" aria-live="polite">
        <span className="text-muted-foreground">Fee for these weights</span>
        <span className="tnum text-2xl font-semibold">{formatMoney(preview)}</span>
      </p>
      <div className="grid items-start gap-5 md:grid-cols-2">
        <Field
          id="collected-date"
          label="Collection date"
          type="date"
          min={dayInDhaka(new Date(request.createdAt))}
          max={today()}
          error={errors.date?.message}
          {...form.register("date")}
        />
        <Controller
          control={form.control}
          name="proofImage"
          render={({ field }) => (
            <ImageField
              id="proof"
              label="Proof photo (optional)"
              purpose="proof"
              value={field.value}
              onChange={field.onChange}
              onBusyChange={setUploading}
            />
          )}
        />
        <div className="md:col-span-2">
          <TextareaField
            id="collection-notes"
            label="Collection notes (optional)"
            hint="Needed when a weight is more than 50% away from the estimate."
            maxLength={500}
            error={errors.notes?.message}
            {...form.register("notes")}
          />
        </div>
      </div>
      <SubmitButton size="default" busy={isSubmitting} busyLabel="Saving…" disabled={isSubmitting || uploading}>
        Save collection
      </SubmitButton>
    </form>
  );
}
