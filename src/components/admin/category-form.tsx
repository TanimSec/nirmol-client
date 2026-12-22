"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { CheckField } from "@/components/forms/check-field";
import { Field } from "@/components/forms/field";
import { FormMessage } from "@/components/forms/form-message";
import { ImageField } from "@/components/forms/image-field";
import { SubmitButton } from "@/components/forms/submit-button";
import { TextareaField } from "@/components/forms/textarea-field";
import { showFormError } from "@/lib/form-error";
import { STREAM_COLORS, streamVar } from "@/lib/streams";
import { useSend } from "@/lib/use-api";
import type { AdminCategory } from "@/types/admin";
import type { CrudFormProps } from "./crud-page";

const twoDecimals = (value: number) => Math.abs(value * 100 - Math.round(value * 100)) < 1e-6;
const toList = (text: string) =>
  text
    .split(/[\n,]/)
    .map((entry) => entry.trim())
    .filter(Boolean);

const schema = z.object({
  name: z.string().trim().min(2, "Enter at least 2 characters").max(40, "Use 40 characters or fewer"),
  description: z.string().trim().min(10, "Enter at least 10 characters").max(300, "Use 300 characters or fewer"),
  image: z.string().min(1, "Upload an image"),
  acceptedExamples: z
    .string()
    .refine((text) => toList(text).length <= 12, "Use 12 examples or fewer")
    .refine((text) => toList(text).every((entry) => entry.length <= 40), "Keep each example under 40 characters"),
  pricePerKg: z
    .number("Enter a price")
    .min(0.5, "Enter at least ৳0.50")
    .max(10_000, "Enter ৳10,000 or less")
    .refine(twoDecimals, "Use at most two decimals"),
  streamColor: z.enum(STREAM_COLORS),
  isActive: z.boolean(),
});

const colorNames: Record<(typeof STREAM_COLORS)[number], string> = {
  paper: "Blue",
  metal: "Orange",
  glass: "Teal",
  plastic: "Yellow",
  ewaste: "Pink",
  organic: "Green",
  other: "Grey",
};

export function CategoryForm({ item, onSaved }: CrudFormProps<AdminCategory>) {
  const send = useSend();
  const [uploading, setUploading] = useState(false);
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: item?.name ?? "",
      description: item?.description ?? "",
      image: item?.image ?? "",
      acceptedExamples: item?.acceptedExamples.join(", ") ?? "",
      pricePerKg: item?.pricePerKg ?? NaN,
      streamColor: item?.streamColor ?? "other",
      isActive: item?.isActive ?? true,
    },
  });
  const { errors, isSubmitting } = form.formState;

  const submit = form.handleSubmit(async (values) => {
    try {
      const body = { ...values, acceptedExamples: toList(values.acceptedExamples) };
      await (item ? send("PATCH", `/admin/categories/${item.id}`, body) : send("POST", "/admin/categories", body));
      onSaved();
    } catch (error) {
      showFormError(form, error);
    }
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {errors.root && <FormMessage type="error">{errors.root.message}</FormMessage>}
      <Controller
        control={form.control}
        name="image"
        render={({ field }) => (
          <ImageField
            id="category-image"
            label="Category image"
            purpose="category"
            value={field.value}
            canRemove={false}
            error={errors.image?.message}
            onChange={(url) => {
              field.onChange(url ?? "");
              form.clearErrors("image");
            }}
            onBusyChange={setUploading}
          />
        )}
      />
      <div className="grid items-start gap-5 sm:grid-cols-[1fr_10rem]">
        <Field id="category-name" label="Name" maxLength={40} error={errors.name?.message} {...form.register("name")} />
        <Field
          id="category-price"
          label="Price per kg (৳)"
          type="number"
          inputMode="decimal"
          min={0.5}
          step="any"
          error={errors.pricePerKg?.message}
          {...form.register("pricePerKg", { valueAsNumber: true })}
        />
      </div>
      {item && (
        <p className="text-sm text-muted-foreground">A new price applies to new requests. Existing requests keep theirs.</p>
      )}
      <TextareaField
        id="category-description"
        label="Description"
        maxLength={300}
        error={errors.description?.message}
        {...form.register("description")}
      />
      <TextareaField
        id="category-examples"
        label="Examples of accepted waste (optional)"
        hint="Separate them with commas. For example: Cartons, Newspapers, Notebooks"
        rows={2}
        error={errors.acceptedExamples?.message}
        {...form.register("acceptedExamples")}
      />
      <fieldset>
        <legend className="mb-2 text-[0.9375rem] font-medium">Colour on cards and charts</legend>
        <div className="flex flex-wrap gap-2">
          {STREAM_COLORS.map((color) => (
            <label
              key={color}
              className="flex cursor-pointer items-center gap-2 rounded-md border bg-card px-3 py-2 has-checked:border-forest has-checked:ring-1 has-checked:ring-forest has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest"
            >
              <input type="radio" value={color} className="sr-only" {...form.register("streamColor")} />
              <span aria-hidden="true" className="size-4 rounded-full" style={{ background: streamVar(color) }} />
              {colorNames[color]}
            </label>
          ))}
        </div>
      </fieldset>
      <Controller
        control={form.control}
        name="isActive"
        render={({ field }) => (
          <CheckField
            id="category-active"
            label="Active"
            hint="Customers can choose it in new requests."
            checked={field.value}
            onChange={field.onChange}
          />
        )}
      />
      <SubmitButton size="default" busy={isSubmitting} busyLabel="Saving…" disabled={isSubmitting || uploading}>
        {item ? "Save changes" : "Add category"}
      </SubmitButton>
    </form>
  );
}
