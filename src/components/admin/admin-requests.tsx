"use client";

import { EmptyState } from "@/components/dashboard/empty-state";
import type { Filter } from "@/components/dashboard/list-toolbar";
import { PageHeader } from "@/components/dashboard/page-header";
import { DateRange } from "@/components/requests/date-range";
import { paymentFilter, RequestList, sortFilter, statusFilter } from "@/components/requests/request-list";
import { useApi } from "@/lib/use-api";
import type { AdminArea } from "@/types/admin";
import type { PageMeta } from "@/types/list";
import { useAllCategories } from "./use-all-categories";

export function AdminRequests() {
  const categories = useAllCategories();
  // shortcut: the first 50 areas, use a searchable picker beyond that.
  const areas = useApi<AdminArea[], PageMeta>("/admin/areas?limit=50");
  const toOptions = (rows: { id: string; name: string }[] = []) =>
    rows.map(({ id, name }) => ({ value: id, label: name }));

  const areaFilter: Filter = { param: "area", label: "Area", all: "All areas", options: toOptions(areas.data?.data) };
  const categoryFilter: Filter = {
    param: "category",
    label: "Waste category",
    all: "All categories",
    options: toOptions(categories.data?.data),
  };

  return (
    <>
      <PageHeader title="Collection requests" />
      <RequestList
        role="ADMIN"
        path="/admin/requests"
        search="Search by request number or customer"
        filters={[statusFilter, paymentFilter, areaFilter, categoryFilter, sortFilter]}
        empty={<EmptyState title="No requests yet" text="Requests appear here as soon as a customer sends one." />}
      >
        <DateRange />
      </RequestList>
    </>
  );
}
