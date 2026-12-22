import Link from "next/link";
import { DataTable, type Column } from "@/components/dashboard/data-table";
import { requestsPathFor } from "@/components/dashboard/nav-items";
import { PaymentStatusBadge, RequestStatusBadge } from "@/components/dashboard/status-badge";
import { StreamBar } from "@/components/dashboard/stream-bar";
import { formatSlot } from "@/lib/dates";
import { formatDate, formatKg, formatMoney } from "@/lib/format";
import type { CollectionRequest } from "@/types/request";
import type { Role } from "@/types/user";
import { weightOf } from "./weights";

function Contents({ request }: { request: CollectionRequest }) {
  const { kg, isActual } = weightOf(request);
  return (
    <div className="space-y-2">
      <p>
        {request.items.map((item) => item.name).join(", ")}{" "}
        <span className="whitespace-nowrap text-muted-foreground">
          {formatKg(kg)}
          {!isActual && " est."}
        </span>
      </p>
      <StreamBar
        items={request.items.map((item) => ({ ...item, kg: item.actualKg ?? item.estimatedKg }))}
      />
    </div>
  );
}

function PickupDay({ request }: { request: CollectionRequest }) {
  const { schedule, pickup } = request;
  return (
    <>
      {formatDate(schedule?.date ?? pickup.preferredDate)}
      <span className="block text-sm text-muted-foreground">
        {schedule ? formatSlot(schedule.slot) : "preferred"}
      </span>
    </>
  );
}

const number = (role: Role): Column<CollectionRequest> => ({
  head: "Request",
  cell: (request) => (
    <>
      <Link
        href={`${requestsPathFor[role]}/${request.id}`}
        className="tnum inline-block py-0.5 font-medium whitespace-nowrap text-forest underline-offset-4 hover:underline"
      >
        {request.requestNumber}
      </Link>
      <span className="block text-sm text-muted-foreground">{formatDate(request.createdAt)}</span>
    </>
  ),
});
const contents: Column<CollectionRequest> = {
  head: "Contents",
  wide: true,
  cell: (request) => <Contents request={request} />,
};
const customer: Column<CollectionRequest> = { head: "Customer", cell: (request) => request.customer.name };
const address: Column<CollectionRequest> = {
  head: "Pickup address",
  cell: ({ pickup }) => (
    <>
      {pickup.address}
      <span className="block text-sm text-muted-foreground">{pickup.area.name}</span>
    </>
  ),
};
const day: Column<CollectionRequest> = { head: "Pickup day", cell: (request) => <PickupDay request={request} /> };
const status: Column<CollectionRequest> = {
  head: "Status",
  cell: (request) => <RequestStatusBadge status={request.status} />,
};
const payment: Column<CollectionRequest> = {
  head: "Payment",
  cell: (request) => <PaymentStatusBadge status={request.paymentStatus} />,
};
const fee: Column<CollectionRequest> = {
  head: "Fee",
  align: "right",
  cell: (request) => (
    <>
      <span className="tnum font-semibold">{formatMoney(request.finalFee ?? request.estimatedFee)}</span>
      {request.finalFee === undefined && <span className="block text-sm text-muted-foreground">estimate</span>}
    </>
  ),
};

const columnsFor: Record<Role, Column<CollectionRequest>[]> = {
  CUSTOMER: [number("CUSTOMER"), contents, day, status, payment, fee],
  OPERATOR: [number("OPERATOR"), customer, address, contents, day, status],
  ADMIN: [number("ADMIN"), customer, contents, day, status, payment, fee],
};

export function RequestTable({
  requests,
  role,
  label = "Collection requests",
}: {
  requests: CollectionRequest[];
  role: Role;
  label?: string;
}) {
  return <DataTable label={label} columns={columnsFor[role]} rows={requests} />;
}
