"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Field } from "@/components/forms/field";
import { FormMessage } from "@/components/forms/form-message";
import { PasswordField } from "@/components/forms/password-field";
import { SubmitButton } from "@/components/forms/submit-button";
import { clearToken } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { emailSchema } from "@/lib/validation";
import { continueUrl } from "./continue-url";

const loginSchema = z.object({ email: emailSchema, password: z.string().min(1, "Enter your password") });

export function LoginForm({ next }: { next?: string }) {
  const [done, setDone] = useState(false);
  const form = useForm({ resolver: zodResolver(loginSchema), defaultValues: { email: "", password: "" } });
  const { errors, isSubmitting } = form.formState;

  const submit = form.handleSubmit(async (values) => {
    clearToken();
    const { error } = await authClient.signIn
      .email(values)
      .catch(() => ({ error: { status: 0, message: undefined } }));
    if (error) {
      const message =
        error.status === 401
          ? "That email and password do not match."
          : error.status === 429
            ? "Too many attempts. Wait a minute and try again."
            : error.message || "We could not log you in. Check your connection and try again.";
      form.setError("root", { message });
      return;
    }
    setDone(true);
    // A full page load, so nothing from the signed-out page is kept.
    window.location.assign(continueUrl(next));
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {errors.root && <FormMessage type="error">{errors.root.message}</FormMessage>}
      {done && <FormMessage type="success">You are logged in. Opening your dashboard…</FormMessage>}
      <Field
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...form.register("email")}
      />
      <PasswordField
        id="password"
        label="Password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...form.register("password")}
      />
      <SubmitButton busy={isSubmitting || done} busyLabel="Logging in…" className="w-full">
        Log in
      </SubmitButton>
    </form>
  );
}
