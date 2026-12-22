"use client";

import Link from "next/link";
import { Avatar } from "@/components/account/avatar";
import type { Column } from "@/components/dashboard/data-table";
import type { OperatorRow } from "@/types/admin";
import { CrudPage } from "./crud-page";
import { OperatorForm } from "./operator-form";

const columns: Column<OperatorRow>[] = [
  {
    head: "Operator",
    cell: (operator) => (
      <span className="flex items-center gap-3">
        <Avatar name={operator.name} image={operator.image} />
        <Link
          href={`/admin/operators/${operator.id}`}
          className="font-medium text-forest underline-offset-4 hover:underline"
        >
          {operator.name}
        </Link>
      </span>
    ),
  },
  {
    head: "Contact",
    wide: true,
    cell: (operator) => (
      <>
        <span className="break-all">{operator.email}</span>
        <span className="tnum block text-sm text-muted-foreground">{operator.phone}</span>
      </>
    ),
  },
  { head: "Open requests", align: "right", cell: (operator) => <span className="tnum">{operator.openRequests}</span> },
  { head: "All requests", align: "right", cell: (operator) => <span className="tnum">{operator.totalRequests}</span> },
];

function deactivateText({ openRequests }: OperatorRow) {
  const base = "They are logged out now and cannot log in again until you activate the account.";
  if (openRequests === 0) return base;
  return `${base} ${openRequests} open ${openRequests === 1 ? "request is" : "requests are"} still assigned to them. Reassign the ones that are not collected yet.`;
}

export function OperatorsPage() {
  return (
    <CrudPage<OperatorRow>
      title="Operators"
      text="People who collect, weigh and sort the waste."
      noun="operator"
      path="/admin/operators"
      search="Search by name, email or phone"
      sorts={[
        { value: "name", label: "Name, A to Z" },
        { value: "-createdAt", label: "Newest first" },
      ]}
      columns={columns}
      active={{
        param: "status",
        on: "ACTIVE",
        off: "INACTIVE",
        is: (operator) => operator.status === "ACTIVE",
        body: (isActive) => ({ status: isActive ? "ACTIVE" : "INACTIVE" }),
      }}
      deactivateText={deactivateText}
      Form={OperatorForm}
      view={{ href: (operator) => `/admin/operators/${operator.id}` }}
    />
  );
}
