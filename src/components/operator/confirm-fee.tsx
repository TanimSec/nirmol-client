"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/format";
import { useSend } from "@/lib/use-api";
import type { CollectionRequest } from "@/types/request";

/** Sends no amount. It only releases the fee that Express has already calculated and saved. */
export function ConfirmFee({ request }: { request: CollectionRequest }) {
  const send = useSend();
  const [open, setOpen] = useState(false);
  const fee = formatMoney(request.finalFee ?? 0);
  return (
    <div className="space-y-4">
      <div>
        <p className="text-4xl font-semibold tracking-tight">{fee}</p>
        <p className="mt-2 max-w-[60ch] text-muted-foreground">
          Actual weight multiplied by the saved prices. Check the weights below, then ask the customer to pay.
        </p>
      </div>
      <Button onClick={() => setOpen(true)}>Confirm final fee</Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title={`Confirm ${fee}?`}
        text={`${request.customer.name} will be asked to pay this amount. The weights cannot be changed after this.`}
        confirm="Confirm fee"
        busyLabel="Confirming…"
        onConfirm={() => send("PATCH", `/operator/requests/${request.id}/confirm-fee`)}
      />
    </div>
  );
}
