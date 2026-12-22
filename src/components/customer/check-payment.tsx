"use client";

import { useState } from "react";
import { toast } from "sonner";
import { SubmitButton } from "@/components/forms/submit-button";
import { messageOf, useSend } from "@/lib/use-api";
import type { Payment } from "@/types/payment";

/** Asks SSLCommerz again, for a customer who paid but whose browser never came back. */
export function CheckPayment({ id }: { id: string }) {
  const send = useSend();
  const [busy, setBusy] = useState(false);

  async function check() {
    setBusy(true);
    try {
      const payment = await send<Payment>("POST", `/customer/payments/${id}/check`);
      if (payment.status === "PENDING") toast.info("SSLCommerz has not confirmed this payment yet.");
    } catch (error) {
      toast.error(messageOf(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <SubmitButton type="button" size="default" variant="outline" busy={busy} busyLabel="Checking…" onClick={() => void check()}>
      Check status
    </SubmitButton>
  );
}
