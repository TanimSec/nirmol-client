"use client";

import Link from "next/link";
import { CategoryChart } from "@/components/charts/category-chart";
import { MonthChart } from "@/components/charts/month-chart";
import { EmptyState } from "@/components/dashboard/empty-state";
import { Loaded } from "@/components/dashboard/loaded";
import { PageHeader } from "@/components/dashboard/page-header";
import { Panel } from "@/components/dashboard/panel";
import { StatGrid } from "@/components/dashboard/stat-grid";
import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { RequestTable } from "@/components/requests/request-table";
import { Skeleton } from "@/components/ui/skeleton";
import { formatKg } from "@/lib/format";
import { useApi } from "@/lib/use-api";
import type { PageMeta } from "@/types/list";
import type { CollectionRequest } from "@/types/request";
import type { OperatorStats } from "@/types/stats";

function WorkList({ id, title, query, empty }: { id: string; title: string; query: string; empty: string }) {
  const list = useApi<CollectionRequest[], PageMeta>(`/operator/requests?${query}&limit=5`);
  return (
    <Panel
      id={id}
      title={title}
      flush
      aside={
        <Link href={`/operator/requests?${query}`} className="inline-block py-1 font-medium text-forest underline-offset-4 hover:underline">
          View all
        </Link>
      }
    >
      <Loaded query={list} skeleton={<TableSkeleton rows={3} />}>
        {({ data }) =>
          data.length > 0 ? (
            <RequestTable requests={data} role="OPERATOR" label={title} />
          ) : (
            <EmptyState title="Nothing here right now" text={empty} />
          )
        }
      </Loaded>
    </Panel>
  );
}

export function OperatorOverview() {
  const stats = useApi<OperatorStats>("/operator/stats");
  return (
    <>
      <PageHeader title="Overview" />
      <div className="space-y-6">
        <Loaded query={stats} skeleton={<Skeleton className="h-48" />}>
          {({ data }) => (
            <StatGrid
              stats={[
                { label: "Total assigned requests", value: String(data.totalAssigned) },
                { label: "New assigned requests", value: String(data.newRequests) },
                { label: "Scheduled pickups", value: String(data.scheduledPickups) },
                { label: "Collected requests", value: String(data.collectedRequests) },
                { label: "Completed requests", value: String(data.completedRequests) },
                { label: "Total waste collected", value: formatKg(data.collectedKg) },
              ]}
            />
          )}
        </Loaded>
        <WorkList
          id="new"
          title="New requests to schedule"
          query="status=APPROVED&sort=pickup.preferredDate"
          empty="New pickups appear here when an admin assigns them to you."
        />
        <WorkList
          id="next"
          title="Scheduled pickups"
          query="status=SCHEDULED&sort=pickup.preferredDate"
          empty="Confirm a day for a new request and it moves here."
        />
        <Loaded
          query={stats}
          skeleton={
            <div className="grid gap-6 xl:grid-cols-2">
              <Skeleton className="h-80" />
              <Skeleton className="h-80" />
            </div>
          }
        >
          {({ data }) => (
            <div className="grid items-start gap-6 xl:grid-cols-2">
              <MonthChart
                id="monthly"
                title="Waste collected each month"
                measure="Collected"
                format={formatKg}
                data={data.monthly.map((row) => ({ month: row.month, value: row.collectedKg }))}
              />
              <CategoryChart id="categories" title="Waste by category" data={data.byCategory} />
            </div>
          )}
        </Loaded>
      </div>
    </>
  );
}
