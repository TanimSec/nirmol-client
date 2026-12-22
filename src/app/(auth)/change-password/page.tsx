import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthFormLoading } from "@/components/auth/auth-page";
import { ChangePasswordForm } from "@/components/auth/change-password-form";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Change password" };

async function Content() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return (
    <>
      {user.mustChangePassword && (
        <p className="mb-6 text-muted-foreground">
          You are using a temporary password. Choose your own before you start.
        </p>
      )}
      <ChangePasswordForm />
    </>
  );
}

export default function ChangePasswordPage() {
  return (
    <>
      <h1 className="mb-6 text-4xl">Change password</h1>
      <Suspense fallback={<AuthFormLoading />}>
        <Content />
      </Suspense>
    </>
  );
}
