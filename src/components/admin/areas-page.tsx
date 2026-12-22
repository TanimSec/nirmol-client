"use client";

import type { Column } from "@/components/dashboard/data-table";
import { Facts } from "@/components/dashboard/facts";
import { ActiveBadge } from "@/components/dashboard/status-badge";
import { formatDate } from "@/lib/format";
import type { AdminArea } from "@/types/admin";
import { AreaForm } from "./area-form";
import { catalogActive, refreshPublicPages } from "./catalog-active";
import { CrudPage } from "./crud-page";

const columns: Column<AdminArea>[] = [
  { head: "Area", cell: (area) => <span className="font-medium">{area.name}</span> },
  { head: "City or district", cell: (area) => area.city },
  {
    head: "Description",
    wide: true,
    cell: (area) => area.description || <span className="text-muted-foreground">None</span>,
  },
];

const AreaDetails = ({ item }: { item: AdminArea }) => (
  <Facts
    items={[
      { label: "City or district", value: item.city },
      { label: "Description", value: item.description || "None" },
      { label: "Status", value: <ActiveBadge isActive={item.isActive} /> },
      { label: "Added", value: formatDate(item.createdAt) },
    ]}
  />
);

export function AreasPage() {
  return (
    <CrudPage<AdminArea>
      title="Service areas"
      text="Where customers can request a pickup."
      noun="area"
      path="/admin/areas"
      search="Search by area or city"
      sorts={[
        { value: "name", label: "Name, A to Z" },
        { value: "city", label: "City, A to Z" },
        { value: "-createdAt", label: "Newest first" },
      ]}
      columns={columns}
      active={catalogActive}
      deactivateText={() => "Customers can no longer request a pickup here. Requests that were already sent continue."}
      Form={AreaForm}
      view={{ Details: AreaDetails }}
      afterChange={refreshPublicPages}
    />
  );
}
