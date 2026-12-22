import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthFormLoading, AuthPage, type AuthSearchParams } from "@/components/auth/auth-page";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage({ searchParams }: { searchParams: AuthSearchParams }) {
  return (
    <>
      <h1 className="mb-8 text-4xl">Log in</h1>
      <Suspense fallback={<AuthFormLoading />}>
        <AuthPage kind="login" searchParams={searchParams} />
      </Suspense>
    </>
  );
}
