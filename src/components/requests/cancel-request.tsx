"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { Button } from "@/components/ui/button";
import { useSend } from "@/lib/use-api";
import type { CollectionRequest } from "@/types/request";

/** For the customer who made the request, and for admins. */
export function CancelRequest({ request, path }: { request: CollectionRequest; path: string }) {
  const [open, setOpen] = useState(false);
  const send = useSend();
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Cancel request
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title={`Cancel ${request.requestNumber}?`}
        text="Nobody will come to collect this waste. A cancelled request cannot be opened again."
        reason={{ label: "Reason (optional)", min: 0 }}
        confirm="Cancel request"
        busyLabel="Cancelling…"
        isDestructive
        onConfirm={(reason) => send("PATCH", `${path}/${request.id}/cancel`, reason ? { reason } : {})}
      />
    </>
  );
}
