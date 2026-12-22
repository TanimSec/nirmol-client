"use client";

import Image from "next/image";
import type { Column } from "@/components/dashboard/data-table";
import { Facts } from "@/components/dashboard/facts";
import { ActiveBadge } from "@/components/dashboard/status-badge";
import { formatDate, formatMoney } from "@/lib/format";
import { streamVar } from "@/lib/streams";
import type { AdminCategory } from "@/types/admin";
import { catalogActive, refreshPublicPages } from "./catalog-active";
import { CategoryForm } from "./category-form";
import { CrudPage } from "./crud-page";

const columns: Column<AdminCategory>[] = [
  {
    head: "Category",
    cell: (category) => (
      <span className="flex items-center gap-3">
        <span aria-hidden="true" className="h-11 w-1.5 rounded-full" style={{ background: streamVar(category.streamColor) }} />
        <Image src={category.image} alt="" width={64} height={48} className="h-12 w-16 rounded-md object-cover" />
        <span className="font-medium">{category.name}</span>
      </span>
    ),
  },
  { head: "Description", wide: true, cell: (category) => <span className="line-clamp-2">{category.description}</span> },
  {
    head: "Price per kg",
    align: "right",
    cell: (category) => <span className="tnum font-semibold">{formatMoney(category.pricePerKg)}</span>,
  },
];

function CategoryDetails({ item }: { item: AdminCategory }) {
  return (
    <div className="space-y-5">
      <div className="relative aspect-[16/9] overflow-hidden rounded-md">
        <Image src={item.image} alt={item.name} fill sizes="(min-width: 640px) 34rem, 90vw" className="object-cover" />
      </div>
      <Facts
        items={[
          { label: "Price per kg", value: formatMoney(item.pricePerKg) },
          { label: "Description", value: item.description },
          { label: "Accepted waste", value: item.acceptedExamples.join(", ") },
          { label: "Status", value: <ActiveBadge isActive={item.isActive} /> },
          { label: "Added", value: formatDate(item.createdAt) },
        ]}
      />
    </div>
  );
}

export function CategoriesPage() {
  return (
    <CrudPage<AdminCategory>
      title="Waste categories"
      text="What customers can hand over, and the price of each kilogram."
      noun="category"
      path="/admin/categories"
      search="Search categories"
      sorts={[
        { value: "name", label: "Name, A to Z" },
        { value: "-pricePerKg", label: "Highest price" },
        { value: "pricePerKg", label: "Lowest price" },
        { value: "-createdAt", label: "Newest first" },
      ]}
      columns={columns}
      active={catalogActive}
      deactivateText={() =>
        "Customers can no longer choose it in new requests. Existing requests keep its name, picture and price."
      }
      Form={CategoryForm}
      view={{ Details: CategoryDetails }}
      afterChange={refreshPublicPages}
    />
  );
}
