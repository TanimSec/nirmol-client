"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Field } from "@/components/forms/field";
import { FormMessage } from "@/components/forms/form-message";
import { PasswordField } from "@/components/forms/password-field";
import { SubmitButton } from "@/components/forms/submit-button";
import { showFormError } from "@/lib/form-error";
import { useSend } from "@/lib/use-api";
import { emailSchema, nameSchema, passwordSchema, phoneSchema } from "@/lib/validation";
import type { OperatorRow } from "@/types/admin";
import type { CrudFormProps } from "./crud-page";

const details = z.object({ name: nameSchema, email: emailSchema, phone: phoneSchema });
const createSchema = details.extend({ password: passwordSchema });
// The password field is not shown for an existing operator, so it must not block the form.
const editSchema = details.extend({ password: z.string() });

export function OperatorForm({ item, onSaved }: CrudFormProps<OperatorRow>) {
  const send = useSend();
  const form = useForm({
    resolver: zodResolver(item ? editSchema : createSchema),
    defaultValues: { name: item?.name ?? "", email: item?.email ?? "", phone: item?.phone ?? "", password: "" },
  });
  const { errors, isSubmitting } = form.formState;

  const submit = form.handleSubmit(async ({ password, ...values }) => {
    try {
      await (item
        ? send("PATCH", `/admin/operators/${item.id}`, values)
        : send("POST", "/admin/operators", { ...values, password }));
      onSaved();
    } catch (error) {
      showFormError(form, error);
    }
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {errors.root && <FormMessage type="error">{errors.root.message}</FormMessage>}
      <Field id="operator-name" label="Full name" autoComplete="off" error={errors.name?.message} {...form.register("name")} />
      <Field
        id="operator-email"
        label="Email"
        type="email"
        autoComplete="off"
        hint={item ? "The operator logs in with this address." : undefined}
        error={errors.email?.message}
        {...form.register("email")}
      />
      <Field
        id="operator-phone"
        label="Mobile number"
        type="tel"
        autoComplete="off"
        error={errors.phone?.message}
        {...form.register("phone")}
      />
      {!item && (
        <PasswordField
          id="operator-password"
          label="Temporary password"
          autoComplete="new-password"
          hint="At least 8 characters, with a letter and a number. The operator chooses a new one at the first login."
          error={errors.password?.message}
          {...form.register("password")}
        />
      )}
      <SubmitButton size="default" busy={isSubmitting} busyLabel="Saving…">
        {item ? "Save changes" : "Add operator"}
      </SubmitButton>
    </form>
  );
}
