"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Loaded } from "@/components/dashboard/loaded";
import { CheckField } from "@/components/forms/check-field";
import { Field } from "@/components/forms/field";
import { FormMessage } from "@/components/forms/form-message";
import { SubmitButton } from "@/components/forms/submit-button";
import { Skeleton } from "@/components/ui/skeleton";
import { showFormError } from "@/lib/form-error";
import { useSend } from "@/lib/use-api";
import type { AdminCenter } from "@/types/admin";
import type { CrudFormProps } from "./crud-page";
import { useAllCategories } from "./use-all-categories";

const schema = z.object({
  name: z.string().trim().min(2, "Enter at least 2 characters").max(80, "Use 80 characters or fewer"),
  address: z.string().trim().min(5, "Enter at least 5 characters").max(200, "Use 200 characters or fewer"),
  acceptedCategories: z.array(z.string()),
  isActive: z.boolean(),
});

export function CenterForm({ item, onSaved }: CrudFormProps<AdminCenter>) {
  const send = useSend();
  const categories = useAllCategories();
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: item?.name ?? "",
      address: item?.address ?? "",
      acceptedCategories: item?.acceptedCategories ?? [],
      isActive: item?.isActive ?? true,
    },
  });
  const { errors, isSubmitting } = form.formState;

  const submit = form.handleSubmit(async (values) => {
    try {
      await (item ? send("PATCH", `/admin/centers/${item.id}`, values) : send("POST", "/admin/centers", values));
      onSaved();
    } catch (error) {
      showFormError(form, error);
    }
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {errors.root && <FormMessage type="error">{errors.root.message}</FormMessage>}
      <Field id="center-name" label="Center name" maxLength={80} error={errors.name?.message} {...form.register("name")} />
      <Field id="center-address" label="Address" maxLength={200} error={errors.address?.message} {...form.register("address")} />
      <fieldset>
        <legend className="text-[0.9375rem] font-medium">Accepted categories</legend>
        <p className="mt-1 mb-3 text-sm text-muted-foreground">Leave all empty if the center takes everything.</p>
        <Loaded query={categories} skeleton={<Skeleton className="h-24" />}>
          {({ data }) => (
            <Controller
              control={form.control}
              name="acceptedCategories"
              render={({ field }) => (
                <div className="grid gap-3 sm:grid-cols-2">
                  {data.map((category) => (
                    <CheckField
                      key={category.id}
                      id={`accepts-${category.id}`}
                      label={category.name}
                      checked={field.value.includes(category.id)}
                      onChange={(checked) =>
                        field.onChange(
                          checked ? [...field.value, category.id] : field.value.filter((id) => id !== category.id),
                        )
                      }
                    />
                  ))}
                </div>
              )}
            />
          )}
        </Loaded>
      </fieldset>
      <Controller
        control={form.control}
        name="isActive"
        render={({ field }) => (
          <CheckField
            id="center-active"
            label="Active"
            hint="Operators can choose it when they record recycling."
            checked={field.value}
            onChange={field.onChange}
          />
        )}
      />
      <SubmitButton size="default" busy={isSubmitting} busyLabel="Saving…">
        {item ? "Save changes" : "Add center"}
      </SubmitButton>
    </form>
  );
}
