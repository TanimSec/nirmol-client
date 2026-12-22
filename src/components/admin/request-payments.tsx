"use client";

import { methodText } from "@/components/customer/payment-text";
import { useState } from "react";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { DataTable, type Column } from "@/components/dashboard/data-table";
import { Loaded } from "@/components/dashboard/loaded";
import { Panel } from "@/components/dashboard/panel";
import { PaymentStatusBadge, StatusBadge } from "@/components/dashboard/status-badge";
import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { Button } from "@/components/ui/button";
import { formatDateTime, formatMoney } from "@/lib/format";
import { useApi, useSend } from "@/lib/use-api";
import type { Payment } from "@/types/payment";

const outcomes: Record<NonNullable<Payment["failureReason"]>, string> = {
  FAILED: "Not completed",
  CANCELLED: "Cancelled by the customer",
  EXPIRED: "Ran out of time",
  GATEWAY_ERROR: "SSLCommerz did not respond",
  DUPLICATE: "Paid twice, refund this one in SSLCommerz",
  REJECTED: "Rejected after a review",
};

/** Every attempt for one request, with a decision for the ones SSLCommerz marked as risky. */
export function RequestPayments({ requestId }: { requestId: string }) {
  const send = useSend();
  const query = useApi<Payment[]>(`/admin/requests/${requestId}/payments`);
  const [held, setHeld] = useState<Payment>();

  const columns: Column<Payment>[] = [
    { head: "Transaction ID", cell: (payment) => <span className="tnum break-all">{payment.tranId}</span> },
    { head: "Amount", cell: (payment) => <span className="tnum font-semibold">{formatMoney(payment.amount)}</span> },
    { head: "Method", cell: methodText },
    { head: "Time", cell: (payment) => formatDateTime(payment.paidAt ?? payment.createdAt) },
    {
      head: "Status",
      cell: (payment) => (
        <>
          {payment.onHold ? <StatusBadge label="On hold" tone="wait" /> : <PaymentStatusBadge status={payment.status} />}
          {payment.failureReason && (
            <span className="mt-1 block text-sm text-muted-foreground">{outcomes[payment.failureReason]}</span>
          )}
          {payment.onHold && (
            <Button variant="outline" size="sm" className="mt-2" onClick={() => setHeld(payment)}>
              Reject payment
            </Button>
          )}
        </>
      ),
    },
  ];

  return (
    <Panel id="payments" title="Payments" flush>
      <Loaded query={query} skeleton={<TableSkeleton rows={2} />}>
        {({ data }) =>
          data.length > 0 ? (
            <DataTable label="Payments for this request" columns={columns} rows={data} />
          ) : (
            <p className="p-5 text-muted-foreground">The customer has not started a payment yet.</p>
          )
        }
      </Loaded>
      <ConfirmDialog
        open={Boolean(held)}
        onOpenChange={(open) => !open && setHeld(undefined)}
        title="Reject this payment?"
        text="Refund it in SSLCommerz first. The customer can then pay again. If SSLCommerz has approved it in the meantime, it is accepted instead."
        confirm="Reject payment"
        busyLabel="Rejecting…"
        isDestructive
        onConfirm={() => send("PATCH", `/admin/payments/${held?.id}/reject`)}
      />
    </Panel>
  );
}
