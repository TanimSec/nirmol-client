"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Field } from "@/components/forms/field";
import { FormMessage } from "@/components/forms/form-message";
import { PasswordField } from "@/components/forms/password-field";
import { SubmitButton } from "@/components/forms/submit-button";
import { clearToken } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { registerSchema } from "@/lib/validation";
import { continueUrl } from "./continue-url";

/** Creates customers only. The server refuses a role from here. */
export function RegisterForm({ next }: { next?: string }) {
  const [done, setDone] = useState(false);
  const form = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", phone: "", password: "" },
  });
  const { errors, isSubmitting } = form.formState;

  const submit = form.handleSubmit(async (values) => {
    clearToken();
    const { error } = await authClient.signUp
      .email(values)
      .catch(() => ({ error: { code: undefined, message: undefined } }));
    if (error?.code?.startsWith("USER_ALREADY_EXISTS")) {
      form.setError("email", { message: "An account with this email already exists. Log in instead." }, { shouldFocus: true });
      return;
    }
    if (error) {
      const message = error.message || "We could not create your account. Check your connection and try again.";
      form.setError("root", { message });
      return;
    }
    setDone(true);
    window.location.assign(continueUrl(next));
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {errors.root && <FormMessage type="error">{errors.root.message}</FormMessage>}
      {done && <FormMessage type="success">Your account is ready. Opening your dashboard…</FormMessage>}
      <Field id="name" label="Full name" autoComplete="name" error={errors.name?.message} {...form.register("name")} />
      <Field
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...form.register("email")}
      />
      <Field
        id="phone"
        label="Mobile number"
        type="tel"
        autoComplete="tel"
        hint="The operator calls this number on pickup day. Example: 01712 345678"
        error={errors.phone?.message}
        {...form.register("phone")}
      />
      <PasswordField
        id="password"
        label="Password"
        autoComplete="new-password"
        hint="At least 8 characters, with a letter and a number"
        error={errors.password?.message}
        {...form.register("password")}
      />
      <SubmitButton busy={isSubmitting || done} busyLabel="Creating your account…" className="w-full">
        Create account
      </SubmitButton>
    </form>
  );
}
