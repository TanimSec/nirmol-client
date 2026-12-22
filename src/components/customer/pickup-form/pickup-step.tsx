import { Controller, useFormContext } from "react-hook-form";
import { Field } from "@/components/forms/field";
import { SelectField } from "@/components/forms/select-field";
import { TextareaField } from "@/components/forms/textarea-field";
import { daysFromToday, slotOptions } from "@/lib/dates";
import type { Area } from "@/types/catalog";
import type { PickupValues } from "./schema";

export function PickupStep({ areas, needsPhone }: { areas: Area[]; needsPhone: boolean }) {
  const { control, register, formState } = useFormContext<PickupValues>();
  const errors = formState.errors.pickup;
  return (
    <div>
      <h2 className="text-xl">Where and when?</h2>
      <p className="mt-1.5 mb-5 text-muted-foreground">
        The operator confirms the final day and time, and you get a notification.
      </p>
      <div className="grid max-w-3xl items-start gap-5 md:grid-cols-2">
        <div className="md:col-span-2">
          <Field
            id="address"
            label="Pickup address"
            autoComplete="street-address"
            placeholder="House, road and block"
            error={errors?.address?.message}
            {...register("pickup.address")}
          />
        </div>
        <Controller
          control={control}
          name="pickup.area"
          render={({ field }) => (
            <SelectField
              id="area"
              label="City or area"
              placeholder="Choose your area"
              hint="These are the areas we serve now."
              value={field.value}
              onChange={field.onChange}
              error={errors?.area?.message}
              options={areas.map((area) => ({ value: area.id, label: `${area.name}, ${area.city}` }))}
            />
          )}
        />
        {needsPhone && (
          <Field
            id="phone"
            label="Mobile number"
            type="tel"
            autoComplete="tel"
            hint="The operator calls this number on pickup day."
            error={formState.errors.phone?.message}
            {...register("phone")}
          />
        )}
        <div className="grid items-start gap-5 sm:grid-cols-2 md:col-span-2">
          <Field
            id="date"
            label="Preferred date"
            type="date"
            min={daysFromToday(1)}
            max={daysFromToday(60)}
            error={errors?.preferredDate?.message}
            {...register("pickup.preferredDate")}
          />
          <Controller
            control={control}
            name="pickup.preferredSlot"
            render={({ field }) => (
              <SelectField
                id="slot"
                label="Preferred time"
                placeholder="Choose a time"
                value={field.value}
                onChange={field.onChange}
                error={errors?.preferredSlot?.message}
                options={slotOptions}
              />
            )}
          />
        </div>
        <div className="md:col-span-2">
          <TextareaField
            id="instructions"
            label="Instructions for the operator (optional)"
            placeholder="For example: ring the bell for flat 4B"
            maxLength={500}
            error={errors?.instructions?.message}
            {...register("pickup.instructions")}
          />
        </div>
      </div>
    </div>
  );
}
