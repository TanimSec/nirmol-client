"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { FormMessage } from "@/components/forms/form-message";
import { PasswordField } from "@/components/forms/password-field";
import { SubmitButton } from "@/components/forms/submit-button";
import { authClient } from "@/lib/auth-client";
import { passwordSchema } from "@/lib/validation";

const schema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password"),
    newPassword: passwordSchema,
    repeat: z.string(),
  })
  .refine((values) => values.newPassword === values.repeat, {
    path: ["repeat"],
    message: "The two new passwords are different",
  });

export function ChangePasswordForm() {
  const [done, setDone] = useState(false);
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { currentPassword: "", newPassword: "", repeat: "" },
  });
  const { errors, isSubmitting } = form.formState;

  const submit = form.handleSubmit(async ({ currentPassword, newPassword }) => {
    const { error } = await authClient
      .changePassword({ currentPassword, newPassword, revokeOtherSessions: true })
      .catch(() => ({ error: { code: undefined, message: undefined } }));
    if (error?.code === "INVALID_PASSWORD") {
      form.setError("currentPassword", { message: "This is not your current password" }, { shouldFocus: true });
      return;
    }
    if (error?.code === "CREDENTIAL_ACCOUNT_NOT_FOUND") {
      form.setError("root", { message: "You log in with Google, so this account has no password to change." });
      return;
    }
    if (error) {
      form.setError("root", { message: error.message || "The password was not changed. Please try again." });
      return;
    }
    setDone(true);
    window.location.assign("/continue");
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {errors.root && <FormMessage type="error">{errors.root.message}</FormMessage>}
      {done && <FormMessage type="success">Password changed. Opening your dashboard…</FormMessage>}
      <PasswordField
        id="current-password"
        label="Current password"
        autoComplete="current-password"
        error={errors.currentPassword?.message}
        {...form.register("currentPassword")}
      />
      <PasswordField
        id="new-password"
        label="New password"
        autoComplete="new-password"
        hint="At least 8 characters, with a letter and a number"
        error={errors.newPassword?.message}
        {...form.register("newPassword")}
      />
      <PasswordField
        id="repeat-password"
        label="Repeat the new password"
        autoComplete="new-password"
        error={errors.repeat?.message}
        {...form.register("repeat")}
      />
      <SubmitButton busy={isSubmitting || done} busyLabel="Saving…" className="w-full">
        Save new password
      </SubmitButton>
    </form>
  );
}
