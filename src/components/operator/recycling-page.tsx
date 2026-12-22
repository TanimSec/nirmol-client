"use client";

import Link from "next/link";
import { EmptyState } from "@/components/dashboard/empty-state";
import { ListToolbar } from "@/components/dashboard/list-toolbar";
import { Loaded } from "@/components/dashboard/loaded";
import { PageHeader } from "@/components/dashboard/page-header";
import { Pager } from "@/components/dashboard/pager";
import { Panel } from "@/components/dashboard/panel";
import { RecyclingSummary } from "@/components/requests/recycling-summary";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/lib/use-api";
import { useListParams } from "@/lib/use-list-params";
import type { PageMeta } from "@/types/list";
import type { CollectionRequest } from "@/types/request";
import { RecyclingWork } from "./recycling-work";

/** Paid requests that wait for sorting, or the finished ones. */
export function RecyclingPage() {
  const params = useListParams();
  const isDone = params.get("status") === "COMPLETED";
  const query = useApi<CollectionRequest[], PageMeta>(
    `/operator/requests${params.query({ status: isDone ? "COMPLETED" : "PAID", limit: "5" })}`,
  );

  return (
    <>
      <PageHeader title="Recycling" text="Record what happened to each category after the customer has paid." />
      <div className="mb-6 overflow-hidden rounded-lg border bg-card [&>div]:border-b-0">
        <ListToolbar
          search="Search by request number or customer"
          params={params}
          filters={[
            {
              param: "status",
              label: "Processing",
              fallback: "PAID",
              options: [
                { value: "PAID", label: "To process" },
                { value: "COMPLETED", label: "Completed" },
              ],
            },
          ]}
        />
      </div>
      <Loaded query={query} skeleton={<Skeleton className="h-80" />}>
        {({ data, meta }) => (
          <div className="space-y-6">
            {data.map((request) => (
              <Panel
                key={request.id}
                id={request.id}
                title={request.requestNumber}
                aside={
                  <span className="text-[0.9375rem]">
                    {request.customer.name},{" "}
                    <Link
                      href={`/operator/requests/${request.id}`}
                      className="font-medium text-forest underline-offset-4 hover:underline"
                    >
                      open request<span className="sr-only"> {request.requestNumber}</span>
                    </Link>
                  </span>
                }
              >
                {isDone ? <RecyclingSummary items={request.items} /> : <RecyclingWork request={request} />}
              </Panel>
            ))}
            <div className="overflow-hidden rounded-lg border bg-card empty:hidden [&>nav]:border-t-0">
              {data.length === 0 && (
                <EmptyState
                  title={params.get("q") ? "No requests match" : isDone ? "Nothing completed yet" : "Nothing to process"}
                  text={
                    params.get("q")
                      ? "Change the search to see more."
                      : isDone
                        ? "Requests move here when you mark them as completed."
                        : "Requests appear here as soon as the customer has paid."
                  }
                />
              )}
              <Pager meta={meta} onPage={(page) => params.set({ page: String(page) })} />
            </div>
          </div>
        )}
      </Loaded>
    </>
  );
}
