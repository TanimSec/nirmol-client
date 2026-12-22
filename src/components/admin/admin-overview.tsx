"use client";

import Link from "next/link";
import { CategoryChart } from "@/components/charts/category-chart";
import { ChartPanel } from "@/components/charts/chart-panel";
import { MonthChart } from "@/components/charts/month-chart";
import { DataTable, type Column } from "@/components/dashboard/data-table";
import { EmptyState } from "@/components/dashboard/empty-state";
import { Loaded } from "@/components/dashboard/loaded";
import { PageHeader } from "@/components/dashboard/page-header";
import { Panel } from "@/components/dashboard/panel";
import { StatGrid } from "@/components/dashboard/stat-grid";
import { requestStatusLabel } from "@/components/dashboard/status-badge";
import { StatusOverview } from "@/components/dashboard/status-overview";
import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { RecyclingBar } from "@/components/requests/recycling-bar";
import { RequestTable } from "@/components/requests/request-table";
import { Skeleton } from "@/components/ui/skeleton";
import { formatKg, formatMoney } from "@/lib/format";
import { useApi } from "@/lib/use-api";
import type { PageMeta } from "@/types/list";
import { REQUEST_STATUSES, type CollectionRequest } from "@/types/request";
import type { AdminAnalytics, AdminStats } from "@/types/stats";

const count = (value: number) => value.toLocaleString("en");
const number = (value: string) => <span className="tnum">{value}</span>;

const areaColumns: Column<AdminAnalytics["areas"][number]>[] = [
  {
    head: "Area",
    cell: (area) => (
      <>
        <span className="font-medium">{area.name}</span>
        <span className="block text-sm text-muted-foreground">{area.city}</span>
      </>
    ),
  },
  { head: "Requests", align: "right", cell: (area) => number(count(area.requests)) },
  { head: "Completed", align: "right", cell: (area) => number(count(area.completed)) },
  { head: "Collected", align: "right", cell: (area) => number(formatKg(area.collectedKg)) },
  { head: "Revenue", align: "right", cell: (area) => number(formatMoney(area.revenue)) },
];

const centerColumns: Column<AdminAnalytics["centers"][number]>[] = [
  { head: "Center", cell: (center) => <span className="font-medium">{center.name}</span> },
  { head: "Batches", align: "right", cell: (center) => number(count(center.batches)) },
  { head: "Received", align: "right", cell: (center) => number(formatKg(center.collectedKg)) },
  { head: "Recyclable", align: "right", cell: (center) => number(formatKg(center.recyclableKg)) },
  { head: "Recovery rate", align: "right", cell: (center) => number(`${center.recoveryRate}%`) },
];

function WaitingRequests() {
  const query = useApi<CollectionRequest[], PageMeta>("/admin/requests?status=REQUESTED&sort=createdAt&limit=5");
  return (
    <Panel
      id="waiting"
      title="Waiting for approval"
      flush
      aside={
        <Link
          href="/admin/requests?status=REQUESTED&sort=createdAt"
          className="inline-block py-1 font-medium text-forest underline-offset-4 hover:underline"
        >
          View all
        </Link>
      }
    >
      <Loaded query={query} skeleton={<TableSkeleton rows={3} />}>
        {({ data }) =>
          data.length > 0 ? (
            <RequestTable requests={data} role="ADMIN" label="Requests waiting for approval" />
          ) : (
            <EmptyState title="All caught up" text="New requests from customers appear here first." />
          )
        }
      </Loaded>
    </Panel>
  );
}

export function AdminOverview() {
  const stats = useApi<AdminStats>("/admin/stats");
  const analytics = useApi<AdminAnalytics>("/admin/analytics");
  const chartSkeleton = (
    <div className="grid gap-6 xl:grid-cols-2">
      <Skeleton className="h-80" />
      <Skeleton className="h-80" />
    </div>
  );

  return (
    <>
      <PageHeader title="Overview" />
      <div className="space-y-6">
        <Loaded query={stats} skeleton={<Skeleton className="h-72" />}>
          {({ data }) => (
            <StatGrid
              stats={[
                { label: "Total customers", value: count(data.customers) },
                { label: "Total operators", value: count(data.operators) },
                { label: "Total collection requests", value: count(data.totalRequests) },
                { label: "Pending requests", value: count(data.pendingRequests) },
                { label: "Scheduled pickups", value: count(data.scheduledPickups) },
                { label: "Completed requests", value: count(data.completedRequests) },
                { label: "Total waste collected", value: formatKg(data.collectedKg) },
                { label: "Total recycled waste", value: formatKg(data.recyclableKg) },
                { label: "Total revenue", value: formatMoney(data.revenue) },
              ]}
            />
          )}
        </Loaded>
        <WaitingRequests />
        <Loaded query={analytics} skeleton={chartSkeleton}>
          {({ data }) => (
            <div className="grid items-start gap-6 xl:grid-cols-2">
              <MonthChart
                id="requests"
                title="Collection requests each month"
                measure="Requests"
                format={count}
                data={data.monthly.map((row) => ({ month: row.month, value: row.requests }))}
              />
              <MonthChart
                id="revenue"
                title="Revenue each month"
                measure="Revenue"
                format={formatMoney}
                data={data.monthly.map((row) => ({ month: row.month, value: row.revenue }))}
              />
              <MonthChart
                id="collected"
                title="Waste collected each month"
                measure="Collected"
                format={formatKg}
                data={data.monthly.map((row) => ({ month: row.month, value: row.collectedKg }))}
              />
              <CategoryChart id="categories" title="Waste by category" data={data.byCategory} />
            </div>
          )}
        </Loaded>
        <Loaded query={stats} skeleton={chartSkeleton}>
          {({ data }) => (
            <div className="grid items-start gap-6 xl:grid-cols-2">
              <ChartPanel
                id="status"
                title="Requests by status"
                heads={["Status", "Requests"]}
                rows={REQUEST_STATUSES.map((status) => [requestStatusLabel(status), count(data.byStatus[status])])}
                isEmpty={data.totalRequests === 0}
              >
                <StatusOverview counts={data.byStatus} />
              </ChartPanel>
              <ChartPanel
                id="recycled"
                title="Recycled and not recycled"
                heads={["Result", "Weight"]}
                rows={[
                  ["Recyclable", formatKg(data.recyclableKg)],
                  ["Not recyclable", formatKg(data.nonRecyclableKg)],
                ]}
                isEmpty={data.recyclableKg + data.nonRecyclableKg === 0}
              >
                <p className="mb-5 text-muted-foreground">
                  Of all waste that was sorted.{" "}
                  {data.collectedKg > data.recyclableKg + data.nonRecyclableKg &&
                    "Some collected waste is still waiting for payment or sorting."}
                </p>
                <RecyclingBar recyclableKg={data.recyclableKg} nonRecyclableKg={data.nonRecyclableKg} />
              </ChartPanel>
            </div>
          )}
        </Loaded>
        <Loaded query={analytics} skeleton={chartSkeleton}>
          {({ data }) => (
            <>
              <Panel id="areas" title="Collection by area" flush>
                {data.areas.length > 0 ? (
                  <DataTable label="Collection by area" columns={areaColumns} rows={data.areas} />
                ) : (
                  <EmptyState title="No requests yet" text="Each area appears after its first request." />
                )}
              </Panel>
              <Panel id="centers" title="Recycling center performance" flush>
                {data.centers.length > 0 ? (
                  <DataTable label="Recycling center performance" columns={centerColumns} rows={data.centers} />
                ) : (
                  <EmptyState title="No results yet" text="Centers appear after an operator records recycled waste." />
                )}
              </Panel>
            </>
          )}
        </Loaded>
      </div>
    </>
  );
}
