"use client";

import { useEffect, useState } from "react";
import { FormMessage } from "@/components/forms/form-message";
import { SubmitButton } from "@/components/forms/submit-button";
import { messageOf, useSend } from "@/lib/use-api";

/** Opens SSLCommerz. The amount is not sent: Express reads the saved final fee. */
export function PayButton({ requestId, children }: { requestId: string; children: React.ReactNode }) {
  const send = useSend();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  // The browser's Back button can restore this page exactly as it was left, with the button still busy.
  useEffect(() => {
    const restored = (event: PageTransitionEvent) => event.persisted && setBusy(false);
    window.addEventListener("pageshow", restored);
    return () => window.removeEventListener("pageshow", restored);
  }, []);

  async function pay() {
    setBusy(true);
    setError(undefined);
    try {
      const { gatewayUrl } = await send<{ gatewayUrl: string }>("POST", `/customer/requests/${requestId}/pay`);
      window.location.assign(gatewayUrl);
    } catch (problem) {
      setError(messageOf(problem));
      setBusy(false);
    }
  }

  return (
    <div className="space-y-3">
      <SubmitButton type="button" size="lg" busy={busy} busyLabel="Opening SSLCommerz…" onClick={() => void pay()}>
        {children}
      </SubmitButton>
      {error && <FormMessage type="error">{error}</FormMessage>}
    </div>
  );
}
