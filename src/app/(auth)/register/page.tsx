import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthFormLoading, AuthPage, type AuthSearchParams } from "@/components/auth/auth-page";

export const metadata: Metadata = { title: "Create an account" };

export default function RegisterPage({ searchParams }: { searchParams: AuthSearchParams }) {
  return (
    <>
      <h1 className="text-4xl">Create an account</h1>
      <p className="mt-3 mb-8 text-muted-foreground">Book pickups, pay online and see what was recycled.</p>
      <Suspense fallback={<AuthFormLoading />}>
        <AuthPage kind="register" searchParams={searchParams} />
      </Suspense>
    </>
  );
}
