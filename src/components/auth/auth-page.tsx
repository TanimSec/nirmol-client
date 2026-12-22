import Link from "next/link";
import { redirect } from "next/navigation";
import { FormMessage } from "@/components/forms/form-message";
import { Skeleton } from "@/components/ui/skeleton";
import { getCurrentUser } from "@/lib/session";
import { continueUrl } from "./continue-url";
import { GoogleButton } from "./google-button";
import { LoginForm } from "./login-form";
import { RegisterForm } from "./register-form";

export type AuthSearchParams = Promise<Record<string, string | string[] | undefined>>;

const single = (value: string | string[] | undefined) => (typeof value === "string" ? value : undefined);

/** Google returns here with a code when something went wrong. */
function googleError(code: string) {
  if (/deactivated/i.test(code)) return "This account is deactivated. Contact support.";
  if (/not.linked/i.test(code)) return "This email already has a password. Log in with your email and password.";
  return "Google login did not finish. Try again, or use your email.";
}

export async function AuthPage({ kind, searchParams }: { kind: "login" | "register"; searchParams: AuthSearchParams }) {
  const params = await searchParams;
  const next = single(params.next);
  const error = single(params.error);
  if (await getCurrentUser()) redirect(continueUrl(next));

  const isLogin = kind === "login";
  const other = isLogin ? "/register" : "/login";
  return (
    <div className="space-y-6">
      {error && <FormMessage type="error">{googleError(error)}</FormMessage>}
      <GoogleButton next={next} />
      <p className="flex items-center gap-4 text-sm text-muted-foreground before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
        or use your email
      </p>
      {isLogin ? <LoginForm next={next} /> : <RegisterForm next={next} />}
      <p className="text-muted-foreground">
        {isLogin ? "New to Nirmol? " : "Already have an account? "}
        <Link
          href={next ? `${other}?${new URLSearchParams({ next })}` : other}
          className="font-medium text-forest underline underline-offset-4"
        >
          {isLogin ? "Create an account" : "Log in"}
        </Link>
      </p>
    </div>
  );
}

export function AuthFormLoading() {
  return (
    <div className="space-y-6" role="status">
      <span className="sr-only">Loading the form</span>
      <Skeleton className="h-13 w-full" />
      <Skeleton className="h-11 w-full" />
      <Skeleton className="h-11 w-full" />
      <Skeleton className="h-13 w-full" />
    </div>
  );
}
