import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate, formatKg, formatMoney } from "@/lib/format";
import type { RequestSummary } from "@/types/request";
import { PaymentStatusBadge, RequestStatusBadge } from "./status-badge";
import { StreamBar } from "./stream-bar";

const totalKg = (request: RequestSummary) =>
  request.categories.reduce((sum, category) => sum + category.kg, 0);

function Fee({ request }: { request: RequestSummary }) {
  return (
    <>
      <span className="tnum font-mono">{formatMoney(request.fee)}</span>
      {!request.isFinalFee && (
        <span className="block text-sm text-muted-foreground">estimate</span>
      )}
    </>
  );
}

function Contents({ request }: { request: RequestSummary }) {
  return (
    <div className="space-y-2">
      <p>
        {request.categories.map((category) => category.name).join(", ")}{" "}
        <span className="text-muted-foreground">{formatKg(totalKg(request))}</span>
      </p>
      <StreamBar items={request.categories} />
    </div>
  );
}

const linkClass = "tnum font-mono text-sm font-medium text-forest underline-offset-4 hover:underline";

export function RecentRequests({ requests }: { requests: RequestSummary[] }) {
  return (
    <>
      <div className="hidden md:block">
        <Table className="text-[0.9375rem]">
          <TableHeader>
            <TableRow>
              <TableHead className="pl-5">Request</TableHead>
              <TableHead className="w-[32%]">Contents</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead className="pr-5 text-right">Fee</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.map((request) => (
              <TableRow key={request.id} className="[&>td]:py-4 [&>td]:align-top">
                <TableCell className="pl-5">
                  <Link href={`/dashboard/requests/${request.id}`} className={linkClass}>
                    {request.requestNumber}
                  </Link>
                  <span className="block text-sm text-muted-foreground">
                    {formatDate(request.createdAt)}
                  </span>
                </TableCell>
                <TableCell className="whitespace-normal">
                  <Contents request={request} />
                </TableCell>
                <TableCell>
                  <RequestStatusBadge status={request.status} />
                </TableCell>
                <TableCell>
                  <PaymentStatusBadge status={request.paymentStatus} />
                </TableCell>
                <TableCell className="pr-5 text-right">
                  <Fee request={request} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ul className="divide-y md:hidden">
        {requests.map((request) => (
          <li key={request.id} className="space-y-3 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Link href={`/dashboard/requests/${request.id}`} className={linkClass}>
                  {request.requestNumber}
                </Link>
                <p className="text-sm text-muted-foreground">{formatDate(request.createdAt)}</p>
              </div>
              <div className="text-right">
                <Fee request={request} />
              </div>
            </div>
            <Contents request={request} />
            <div className="flex flex-wrap gap-2">
              <RequestStatusBadge status={request.status} />
              <PaymentStatusBadge status={request.paymentStatus} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
