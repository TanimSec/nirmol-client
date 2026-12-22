"use client";

import { EmptyState } from "@/components/dashboard/empty-state";
import { PageHeader } from "@/components/dashboard/page-header";
import { DateRange } from "@/components/requests/date-range";
import { paymentFilter, RequestList, sortFilter, statusFilter } from "@/components/requests/request-list";

export function OperatorRequests() {
  return (
    <>
      <PageHeader title="Assigned requests" />
      <RequestList
        role="OPERATOR"
        path="/operator/requests"
        search="Search by request number or customer"
        filters={[statusFilter, paymentFilter, sortFilter]}
        empty={<EmptyState title="No requests yet" text="Pickups appear here when an admin assigns them to you." />}
      >
        <DateRange />
      </RequestList>
    </>
  );
}
