"use client";

import { useParams } from "next/navigation";
import { CategoryChart } from "@/components/charts/category-chart";
import { MonthChart } from "@/components/charts/month-chart";
import { EmptyState } from "@/components/dashboard/empty-state";
import { Loaded } from "@/components/dashboard/loaded";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatGrid } from "@/components/dashboard/stat-grid";
import { ActiveBadge } from "@/components/dashboard/status-badge";
import { RequestList, sortFilter, statusFilter } from "@/components/requests/request-list";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, formatKg } from "@/lib/format";
import { useApi } from "@/lib/use-api";
import type { OperatorDetails } from "@/types/admin";

export function OperatorDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const query = useApi<OperatorDetails>(`/admin/operators/${encodeURIComponent(id)}`);
  return (
    <Loaded query={query} skeleton={<Skeleton className="h-96" />}>
      {({ data: { stats, ...operator } }) => (
        <>
          <PageHeader
            back={{ href: "/admin/operators", label: "All operators" }}
            title={operator.name}
            text={
              <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <ActiveBadge isActive={operator.status === "ACTIVE"} />
                <a href={`mailto:${operator.email}`} className="break-all text-forest underline-offset-4 hover:underline">
                  {operator.email}
                </a>
                <a href={`tel:${operator.phone}`} className="tnum text-forest underline-offset-4 hover:underline">
                  {operator.phone}
                </a>
                <span>Added {formatDate(operator.createdAt)}</span>
              </span>
            }
          />
          <div className="space-y-6">
            <StatGrid
              stats={[
                { label: "Assigned requests", value: String(stats.totalAssigned) },
                { label: "New requests", value: String(stats.newRequests) },
                { label: "Scheduled pickups", value: String(stats.scheduledPickups) },
                { label: "Collected requests", value: String(stats.collectedRequests) },
                { label: "Completed requests", value: String(stats.completedRequests) },
                { label: "Total waste collected", value: formatKg(stats.collectedKg) },
              ]}
            />
            <div className="grid items-start gap-6 xl:grid-cols-2">
              <MonthChart
                id="monthly"
                title="Waste collected each month"
                measure="Collected"
                format={formatKg}
                data={stats.monthly.map((row) => ({ month: row.month, value: row.collectedKg }))}
              />
              <CategoryChart id="categories" title="Waste by category" data={stats.byCategory} />
            </div>
            <h2 className="pt-2 text-xl">Assigned requests</h2>
            <RequestList
              role="ADMIN"
              path="/admin/requests"
              fixed={{ operator: operator.id }}
              search="Search by request number or customer"
              filters={[statusFilter, sortFilter]}
              empty={<EmptyState title="No requests yet" text="Assign this operator when you approve a request." />}
            />
          </div>
        </>
      )}
    </Loaded>
  );
}
