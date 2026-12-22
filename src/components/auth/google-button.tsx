"use client";

import { useState } from "react";
import { FormMessage } from "@/components/forms/form-message";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { continueUrl } from "./continue-url";

/** Also registers new people, always as customers. */
export function GoogleButton({ next }: { next?: string }) {
  const [state, setState] = useState<"idle" | "busy" | "failed">("idle");

  async function signIn() {
    setState("busy");
    clearToken();
    const { error } = await authClient.signIn
      .social({ provider: "google", callbackURL: continueUrl(next), errorCallbackURL: "/login" })
      .catch(() => ({ error: true }));
    if (error) setState("failed");
  }

  return (
    <div className="space-y-3">
      <Button variant="outline" size="lg" className="w-full" disabled={state === "busy"} onClick={signIn}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
          <path fill="#4285F4" d="M23 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.2a5.3 5.3 0 0 1-2.3 3.5v2.9h3.7c2.2-2 3.4-5 3.4-8.6Z" />
          <path fill="#34A853" d="M12 23.5c3.1 0 5.7-1 7.6-2.8l-3.7-2.9a7 7 0 0 1-10.4-3.6H1.7v3A11.5 11.5 0 0 0 12 23.5Z" />
          <path fill="#FBBC05" d="M5.5 14.2a6.9 6.9 0 0 1 0-4.4v-3H1.7a11.5 11.5 0 0 0 0 10.4l3.8-3Z" />
          <path fill="#EA4335" d="M12 5.1c1.7 0 3.2.6 4.4 1.7l3.3-3.3A11.5 11.5 0 0 0 1.7 6.8l3.8 3A6.9 6.9 0 0 1 12 5.1Z" />
        </svg>
        {state === "busy" ? "Opening Google…" : "Continue with Google"}
      </Button>
      {state === "failed" && (
        <FormMessage type="error">Google login is not available right now. Use your email instead.</FormMessage>
      )}
    </div>
  );
}
