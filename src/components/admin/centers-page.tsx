"use client";

import type { Column } from "@/components/dashboard/data-table";
import { Facts } from "@/components/dashboard/facts";
import { ActiveBadge } from "@/components/dashboard/status-badge";
import { formatDate } from "@/lib/format";
import type { AdminCenter } from "@/types/admin";
import { catalogActive } from "./catalog-active";
import { CenterForm } from "./center-form";
import { CrudPage } from "./crud-page";
import { useAllCategories } from "./use-all-categories";

function Accepted({ ids }: { ids: string[] }) {
  const { data } = useAllCategories();
  if (ids.length === 0) return "Every category";
  return data?.data
    .filter((category) => ids.includes(category.id))
    .map((category) => category.name)
    .join(", ");
}

const columns: Column<AdminCenter>[] = [
  { head: "Center", cell: (center) => <span className="font-medium">{center.name}</span> },
  { head: "Address", cell: (center) => center.address },
  { head: "Accepts", wide: true, cell: (center) => <Accepted ids={center.acceptedCategories} /> },
];

const CenterDetails = ({ item }: { item: AdminCenter }) => (
  <Facts
    items={[
      { label: "Address", value: item.address },
      { label: "Accepts", value: <Accepted ids={item.acceptedCategories} /> },
      { label: "Status", value: <ActiveBadge isActive={item.isActive} /> },
      { label: "Added", value: formatDate(item.createdAt) },
    ]}
  />
);

export function CentersPage() {
  return (
    <CrudPage<AdminCenter>
      title="Recycling centers"
      text="Where operators take the sorted waste."
      noun="center"
      path="/admin/centers"
      search="Search by name or address"
      sorts={[
        { value: "name", label: "Name, A to Z" },
        { value: "-createdAt", label: "Newest first" },
      ]}
      columns={columns}
      active={catalogActive}
      deactivateText={() => "Operators can no longer choose it. Recycling results that name this center stay as they are."}
      Form={CenterForm}
      view={{ Details: CenterDetails }}
    />
  );
}
