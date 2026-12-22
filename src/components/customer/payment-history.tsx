"use client";

import Link from "next/link";
import { DataTable, type Column } from "@/components/dashboard/data-table";
import { EmptyState } from "@/components/dashboard/empty-state";
import { Loaded } from "@/components/dashboard/loaded";
import { PageHeader } from "@/components/dashboard/page-header";
import { Pager } from "@/components/dashboard/pager";
import { PaymentStatusBadge } from "@/components/dashboard/status-badge";
import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { Button } from "@/components/ui/button";
import { formatDate, formatMoney } from "@/lib/format";
import { useApi } from "@/lib/use-api";
import { useListParams } from "@/lib/use-list-params";
import type { PageMeta } from "@/types/list";
import type { Payment } from "@/types/payment";
import { methodText } from "./payment-text";

const columns: Column<Payment>[] = [
  {
    head: "Request",
    cell: (payment) => (
      <Link
        href={`/dashboard/requests/${payment.requestId}`}
        className="tnum inline-block py-0.5 font-medium whitespace-nowrap text-forest underline-offset-4 hover:underline"
      >
        {payment.requestNumber}
      </Link>
    ),
  },
  { head: "Transaction ID", cell: (payment) => <span className="tnum break-all">{payment.tranId}</span> },
  { head: "Amount", cell: (payment) => <span className="tnum font-semibold">{formatMoney(payment.amount)}</span> },
  { head: "Method", cell: methodText },
  { head: "Date", cell: (payment) => formatDate(payment.paidAt ?? payment.createdAt) },
  { head: "Status", cell: (payment) => <PaymentStatusBadge status={payment.status} /> },
  {
    head: "Details",
    hideHead: true,
    align: "right",
    cell: (payment) => (
      <Button asChild variant="outline" size="sm">
        <Link href={`/dashboard/payments/${payment.id}`}>
          View details<span className="sr-only"> of {payment.tranId}</span>
        </Link>
      </Button>
    ),
  },
];

export function PaymentHistory() {
  const params = useListParams();
  const query = useApi<Payment[], PageMeta>(`/customer/payments${params.query()}`);
  return (
    <>
      <PageHeader title="Payments" text="Every payment attempt, including the ones that did not go through." />
      <div className="overflow-hidden rounded-lg border bg-card">
        <Loaded query={query} skeleton={<TableSkeleton />}>
          {({ data, meta }) => (
            <>
              {data.length > 0 ? (
                <DataTable label="Payments" columns={columns} rows={data} />
              ) : (
                <EmptyState title="No payments yet" text="You pay after your waste is weighed. The receipt will be here." />
              )}
              <Pager meta={meta} onPage={(page) => params.set({ page: String(page) })} />
            </>
          )}
        </Loaded>
      </div>
    </>
  );
}
