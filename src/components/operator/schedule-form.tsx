"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Field } from "@/components/forms/field";
import { FormMessage } from "@/components/forms/form-message";
import { SelectField } from "@/components/forms/select-field";
import { SubmitButton } from "@/components/forms/submit-button";
import { daysFromToday, slotOptions, today } from "@/lib/dates";
import { showFormError } from "@/lib/form-error";
import { useSend } from "@/lib/use-api";
import type { CollectionRequest } from "@/types/request";

const schema = z.object({
  date: z
    .string()
    .min(1, "Choose a date")
    .refine((day) => day >= today(), "Choose today or a later date")
    .refine((day) => day <= daysFromToday(60), "Choose a date within the next 60 days"),
  slot: z.string().min(1, "Choose a time"),
});

/** Starts with what the customer asked for, or with the current schedule when it is changed. */
export function ScheduleForm({ request, onDone }: { request: CollectionRequest; onDone?: () => void }) {
  const send = useSend();
  const { schedule, pickup } = request;
  const date = schedule?.date ?? pickup.preferredDate;
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { date: date >= today() ? date : "", slot: schedule?.slot ?? pickup.preferredSlot },
  });
  const { errors, isSubmitting } = form.formState;

  const submit = form.handleSubmit(async (values) => {
    try {
      await send("PATCH", `/operator/requests/${request.id}/schedule`, values);
      onDone?.();
    } catch (error) {
      showFormError(form, error);
    }
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {errors.root && <FormMessage type="error">{errors.root.message}</FormMessage>}
      <div className="grid max-w-xl items-start gap-5 sm:grid-cols-2">
        <Field
          id="schedule-date"
          label="Pickup date"
          type="date"
          min={today()}
          max={daysFromToday(60)}
          error={errors.date?.message}
          {...form.register("date")}
        />
        <Controller
          control={form.control}
          name="slot"
          render={({ field }) => (
            <SelectField
              id="schedule-slot"
              label="Pickup time"
              placeholder="Choose a time"
              value={field.value}
              onChange={field.onChange}
              error={errors.slot?.message}
              options={slotOptions}
            />
          )}
        />
      </div>
      <SubmitButton size="default" busy={isSubmitting} busyLabel="Saving…">
        {schedule ? "Save new time" : "Confirm schedule"}
      </SubmitButton>
    </form>
  );
}
