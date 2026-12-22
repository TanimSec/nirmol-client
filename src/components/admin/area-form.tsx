"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { CheckField } from "@/components/forms/check-field";
import { Field } from "@/components/forms/field";
import { FormMessage } from "@/components/forms/form-message";
import { SubmitButton } from "@/components/forms/submit-button";
import { TextareaField } from "@/components/forms/textarea-field";
import { showFormError } from "@/lib/form-error";
import { useSend } from "@/lib/use-api";
import type { AdminArea } from "@/types/admin";
import type { CrudFormProps } from "./crud-page";

const schema = z.object({
  name: z.string().trim().min(2, "Enter at least 2 characters").max(60, "Use 60 characters or fewer"),
  city: z.string().trim().min(2, "Enter at least 2 characters").max(60, "Use 60 characters or fewer"),
  description: z.string().trim().max(200, "Use 200 characters or fewer"),
  isActive: z.boolean(),
});

export function AreaForm({ item, onSaved }: CrudFormProps<AdminArea>) {
  const send = useSend();
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: item?.name ?? "",
      city: item?.city ?? "",
      description: item?.description ?? "",
      isActive: item?.isActive ?? true,
    },
  });
  const { errors, isSubmitting } = form.formState;

  const submit = form.handleSubmit(async (values) => {
    try {
      await (item ? send("PATCH", `/admin/areas/${item.id}`, values) : send("POST", "/admin/areas", values));
      onSaved();
    } catch (error) {
      showFormError(form, error);
    }
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {errors.root && <FormMessage type="error">{errors.root.message}</FormMessage>}
      <div className="grid items-start gap-5 sm:grid-cols-2">
        <Field id="area-name" label="Area name" maxLength={60} error={errors.name?.message} {...form.register("name")} />
        <Field id="area-city" label="City or district" maxLength={60} error={errors.city?.message} {...form.register("city")} />
      </div>
      <TextareaField
        id="area-description"
        label="Short description (optional)"
        maxLength={200}
        error={errors.description?.message}
        {...form.register("description")}
      />
      <Controller
        control={form.control}
        name="isActive"
        render={({ field }) => (
          <CheckField
            id="area-active"
            label="Active"
            hint="Customers can request a pickup here."
            checked={field.value}
            onChange={field.onChange}
          />
        )}
      />
      <SubmitButton size="default" busy={isSubmitting} busyLabel="Saving…">
        {item ? "Save changes" : "Add area"}
      </SubmitButton>
    </form>
  );
}
