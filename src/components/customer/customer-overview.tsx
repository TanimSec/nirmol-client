"use client";

import Link from "next/link";
import { EmptyState } from "@/components/dashboard/empty-state";
import { Loaded } from "@/components/dashboard/loaded";
import { PageHeader } from "@/components/dashboard/page-header";
import { Panel } from "@/components/dashboard/panel";
import { StatGrid } from "@/components/dashboard/stat-grid";
import { StatusOverview } from "@/components/dashboard/status-overview";
import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { RequestTable } from "@/components/requests/request-table";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatKg, formatMoney } from "@/lib/format";
import { useApi } from "@/lib/use-api";
import type { PageMeta } from "@/types/list";
import type { CollectionRequest } from "@/types/request";
import type { CustomerStats } from "@/types/stats";

/** The newest request that waits for money, whatever page of the list it is on. */
function PaymentDue() {
  const { data } = useApi<CollectionRequest[], PageMeta>("/customer/requests?status=AWAITING_PAYMENT&limit=1");
  const request = data?.data[0];
  if (!request) return null;
  const others = data.meta.total - 1;
  return (
    <section
      aria-label="Payment due"
      className="flex flex-col gap-4 rounded-lg bg-forest p-5 text-ground sm:flex-row sm:items-center sm:justify-between"
    >
      <p>
        <span className="tnum font-semibold">{request.requestNumber}</span> has been weighed. The final fee is{" "}
        <strong className="tnum font-semibold">{formatMoney(request.finalFee ?? 0)}</strong>.
        {others > 0 && ` ${others} more ${others === 1 ? "request is" : "requests are"} waiting for payment.`}
      </p>
      <Button asChild className="bg-ground text-ink hover:bg-white">
        <Link href={`/dashboard/requests/${request.id}`}>Pay now</Link>
      </Button>
    </section>
  );
}

export function CustomerOverview() {
  const stats = useApi<CustomerStats>("/customer/stats");
  const recent = useApi<CollectionRequest[], PageMeta>("/customer/requests?limit=5");

  return (
    <>
      <PageHeader title="Overview">
        <Button asChild>
          <Link href="/dashboard/request-pickup">Request a pickup</Link>
        </Button>
      </PageHeader>
      <div className="space-y-6">
        <PaymentDue />
        <Loaded query={stats} skeleton={<Skeleton className="h-48" />}>
          {({ data }) => (
            <StatGrid
              stats={[
                { label: "Total requests", value: String(data.totalRequests) },
                { label: "Pending requests", value: String(data.pendingRequests) },
                { label: "Scheduled pickups", value: String(data.scheduledPickups) },
                { label: "Completed collections", value: String(data.completedRequests) },
                { label: "Total waste collected", value: formatKg(data.collectedKg) },
                { label: "Total amount paid", value: formatMoney(data.amountPaid) },
              ]}
            />
          )}
        </Loaded>
        <div className="grid items-start gap-6 2xl:grid-cols-[1fr_22rem]">
          <Panel
            id="recent"
            title="Recent requests"
            flush
            aside={
              <Link href="/dashboard/requests" className="inline-block py-1 font-medium text-forest underline-offset-4 hover:underline">
                View all
              </Link>
            }
          >
            <Loaded query={recent} skeleton={<TableSkeleton rows={4} />}>
              {({ data }) =>
                data.length > 0 ? (
                  <RequestTable requests={data} role="CUSTOMER" label="Recent requests" />
                ) : (
                  <EmptyState title="No pickups yet" text="Sort your waste, choose a day, and we will come to collect it.">
                    <Button asChild>
                      <Link href="/dashboard/request-pickup">Request your first pickup</Link>
                    </Button>
                  </EmptyState>
                )
              }
            </Loaded>
          </Panel>
          <Panel id="status" title="Requests by status">
            <Loaded query={stats} skeleton={<Skeleton className="h-64" />}>
              {({ data }) => <StatusOverview counts={data.byStatus} />}
            </Loaded>
          </Panel>
        </div>
      </div>
    </>
  );
}
