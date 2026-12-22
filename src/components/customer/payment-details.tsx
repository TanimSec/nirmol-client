"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Facts } from "@/components/dashboard/facts";
import { Loaded } from "@/components/dashboard/loaded";
import { PageHeader } from "@/components/dashboard/page-header";
import { Panel } from "@/components/dashboard/panel";
import { PaymentStatusBadge } from "@/components/dashboard/status-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDateTime, formatDate, formatMoney } from "@/lib/format";
import { useApi } from "@/lib/use-api";
import type { Payment } from "@/types/payment";
import { CheckPayment } from "./check-payment";
import { failureText, methodText } from "./payment-text";

export function PaymentDetails() {
  const { id } = useParams<{ id: string }>();
  const query = useApi<Payment>(`/customer/payments/${encodeURIComponent(id)}`);
  return (
    <>
      <PageHeader back={{ href: "/dashboard/payments", label: "All payments" }} title="Payment details" />
      <Loaded query={query} skeleton={<Skeleton className="h-96 max-w-2xl" />}>
        {({ data: payment }) => (
          <Panel
            id="payment"
            title={formatMoney(payment.amount)}
            aside={<PaymentStatusBadge status={payment.status} />}
            className="max-w-2xl"
          >
            <Facts
              items={[
                {
                  label: "Request",
                  value: (
                    <Link
                      href={`/dashboard/requests/${payment.requestId}`}
                      className="tnum font-medium text-forest underline-offset-4 hover:underline"
                    >
                      {payment.requestNumber}
                    </Link>
                  ),
                },
                { label: "Transaction ID", value: <span className="tnum">{payment.tranId}</span> },
                { label: "Bank transaction ID", value: payment.bankTranId },
                { label: "Payment method", value: methodText(payment) },
                { label: "Started", value: `${formatDate(payment.createdAt)} (${formatDateTime(payment.createdAt)})` },
                { label: "Paid", value: payment.paidAt && `${formatDate(payment.paidAt)} (${formatDateTime(payment.paidAt)})` },
                { label: "What happened", value: payment.status === "FAILED" ? failureText(payment) : undefined },
                {
                  label: "Review",
                  value: payment.onHold ? "Our team is reviewing this payment. Please do not pay again." : undefined,
                },
              ]}
            />
            {payment.status === "PENDING" && (
              <div className="mt-6">
                <CheckPayment id={payment.id} />
              </div>
            )}
          </Panel>
        )}
      </Loaded>
    </>
  );
}
