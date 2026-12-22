"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { Button } from "@/components/ui/button";
import { useSend } from "@/lib/use-api";
import type { CollectionRequest } from "@/types/request";

export function RejectRequest({ request }: { request: CollectionRequest }) {
  const [open, setOpen] = useState(false);
  const send = useSend();
  return (
    <>
      <Button variant="outline" className="text-bad" onClick={() => setOpen(true)}>
        Reject request
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title={`Reject ${request.requestNumber}?`}
        text={`${request.customer.name} is told why. A rejected request cannot be opened again.`}
        reason={{ label: "Reason", min: 5 }}
        confirm="Reject request"
        busyLabel="Rejecting…"
        isDestructive
        onConfirm={(reason) => send("PATCH", `/admin/requests/${request.id}/reject`, { reason })}
      />
    </>
  );
}
