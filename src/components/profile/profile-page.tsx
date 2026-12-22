"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { useUser } from "@/components/dashboard/dashboard-providers";
import { PageHeader } from "@/components/dashboard/page-header";
import { Panel } from "@/components/dashboard/panel";
import { Field } from "@/components/forms/field";
import { FormMessage } from "@/components/forms/form-message";
import { ImageField } from "@/components/forms/image-field";
import { SubmitButton } from "@/components/forms/submit-button";
import { Button } from "@/components/ui/button";
import { showFormError } from "@/lib/form-error";
import { useSend } from "@/lib/use-api";
import { nameSchema, phoneSchema } from "@/lib/validation";
import { roleLabel } from "@/types/user";

const schema = z.object({ name: nameSchema, phone: phoneSchema, image: z.string().nullable() });

/** The same page for all three roles. */
export function ProfilePage() {
  const user = useUser();
  const router = useRouter();
  const send = useSend();
  const [uploading, setUploading] = useState(false);
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: user.name, phone: user.phone ?? "", image: user.image },
  });
  const { errors, isSubmitting } = form.formState;

  const submit = form.handleSubmit(async ({ image, ...values }) => {
    try {
      // A Google picture was not uploaded here, so it is only sent when it changed.
      await send("PATCH", "/me", image === user.image ? values : { ...values, image });
      // The name and picture in the header come from the server.
      router.refresh();
    } catch (error) {
      showFormError(form, error);
    }
  });

  return (
    <>
      <PageHeader title="Profile" />
      <div className="grid items-start gap-6 xl:grid-cols-[1fr_22rem]">
        <Panel id="details" title="Your details">
          <form onSubmit={submit} noValidate className="max-w-xl space-y-5">
            {errors.root && <FormMessage type="error">{errors.root.message}</FormMessage>}
            <Controller
              control={form.control}
              name="image"
              render={({ field }) => (
                <ImageField
                  id="image"
                  label="Profile picture (optional)"
                  purpose="profile"
                  value={field.value}
                  error={errors.image?.message}
                  onChange={(url) => field.onChange(url ?? null)}
                  onBusyChange={setUploading}
                />
              )}
            />
            <Field id="name" label="Full name" autoComplete="name" error={errors.name?.message} {...form.register("name")} />
            <Field
              id="phone"
              label="Mobile number"
              type="tel"
              autoComplete="tel"
              hint="Example: 01712 345678"
              error={errors.phone?.message}
              {...form.register("phone")}
            />
            <Field id="email" label="Email" value={user.email} readOnly hint="Your email cannot be changed." className="bg-wash" />
            <SubmitButton size="default" busy={isSubmitting} busyLabel="Saving…" disabled={isSubmitting || uploading}>
              Save changes
            </SubmitButton>
          </form>
        </Panel>
        <Panel id="account" title="Account">
          <p className="text-sm text-muted-foreground">Role</p>
          <p>{roleLabel[user.role]}</p>
          <Button asChild variant="outline" className="mt-5">
            <Link href="/change-password">Change password</Link>
          </Button>
        </Panel>
      </div>
    </>
  );
}
