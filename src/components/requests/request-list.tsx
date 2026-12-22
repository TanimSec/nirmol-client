"use client";

import { EmptyState } from "@/components/dashboard/empty-state";
import { ListToolbar, type Filter } from "@/components/dashboard/list-toolbar";
import { Loaded } from "@/components/dashboard/loaded";
import { Pager } from "@/components/dashboard/pager";
import { requestStatusLabel } from "@/components/dashboard/status-badge";
import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { useApi } from "@/lib/use-api";
import { useListParams } from "@/lib/use-list-params";
import type { PageMeta } from "@/types/list";
import { REQUEST_STATUSES, type CollectionRequest } from "@/types/request";
import type { Role } from "@/types/user";
import { RequestTable } from "./request-table";

export const statusFilter: Filter = {
  param: "status",
  label: "Request status",
  all: "All statuses",
  options: REQUEST_STATUSES.map((status) => ({ value: status, label: requestStatusLabel(status) })),
};

export const paymentFilter: Filter = {
  param: "paymentStatus",
  label: "Payment status",
  all: "All payments",
  options: [
    { value: "UNPAID", label: "Unpaid" },
    { value: "PENDING", label: "Payment pending" },
    { value: "PAID", label: "Paid" },
    { value: "FAILED", label: "Payment failed" },
  ],
};

export const sortFilter: Filter = {
  param: "sort",
  label: "Sort by",
  fallback: "-createdAt",
  options: [
    { value: "-createdAt", label: "Newest first" },
    { value: "createdAt", label: "Oldest first" },
    { value: "pickup.preferredDate", label: "Earliest pickup" },
    { value: "-estimatedFee", label: "Highest estimate" },
  ],
};

/** The searchable list for all three roles. Express limits what each of them receives. */
export function RequestList({
  role,
  path,
  fixed,
  search,
  filters,
  empty,
  children,
}: {
  role: Role;
  path: string;
  /** A filter the reader cannot change, such as one operator's requests. */
  fixed?: Record<string, string>;
  search: string;
  filters: Filter[];
  empty: React.ReactNode;
  children?: React.ReactNode;
}) {
  const params = useListParams();
  const query = useApi<CollectionRequest[], PageMeta>(`${path}${params.query(fixed)}`);

  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <ListToolbar search={search} filters={filters} params={params}>
        {children}
      </ListToolbar>
      <Loaded query={query} skeleton={<TableSkeleton />}>
        {({ data, meta }) => (
          <div aria-busy={query.isPlaceholderData} className={query.isPlaceholderData ? "opacity-60 transition-opacity" : ""}>
            {data.length > 0 ? (
              <RequestTable requests={data} role={role} />
            ) : params.hasFilters || meta.page > 1 ? (
              <EmptyState title="No requests match" text="Change the search or the filters to see more." />
            ) : (
              empty
            )}
            <Pager meta={meta} onPage={(page) => params.set({ page: String(page) })} />
          </div>
        )}
      </Loaded>
    </div>
  );
}
