"use client";

import { CircleCheckIcon, CircleXIcon, ClockIcon } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Loaded } from "@/components/dashboard/loaded";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatMoney } from "@/lib/format";
import { useApi } from "@/lib/use-api";
import type { Payment } from "@/types/payment";
import { CheckPayment } from "./check-payment";
import { canRetry, failureText } from "./payment-text";
import { PayButton } from "./pay-button";

function Result({
  icon: Icon,
  tone,
  title,
  text,
  children,
}: {
  icon: typeof ClockIcon;
  tone: string;
  title: string;
  text: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-2xl rounded-lg border bg-card p-6 sm:p-10">
      <Icon aria-hidden="true" className={`size-12 ${tone}`} strokeWidth={1.75} />
      <h1 className="mt-5 text-3xl">{title}</h1>
      <p className="mt-3 max-w-[60ch] text-muted-foreground">{text}</p>
      <div className="mt-7 flex flex-wrap items-start gap-3">{children}</div>
    </div>
  );
}

function PaymentOutcome({ id }: { id: string }) {
  const query = useApi<Payment>(`/customer/payments/${encodeURIComponent(id)}`);
  return (
    <Loaded query={query} skeleton={<Skeleton className="h-80 max-w-2xl" />}>
      {({ data: payment }) => {
        const toRequest = (
          <Button asChild variant="outline" size="lg">
            <Link href={`/dashboard/requests/${payment.requestId}`}>View request</Link>
          </Button>
        );
        if (payment.status === "PAID") {
          return (
            <Result
              icon={CircleCheckIcon}
              tone="text-good"
              title="Payment received"
              text={`${formatMoney(payment.amount)} was paid for ${payment.requestNumber}. Next, the operator sorts your waste and records what was recycled.`}
            >
              <Button asChild size="lg">
                <Link href={`/dashboard/requests/${payment.requestId}`}>View request</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href={`/dashboard/payments/${payment.id}`}>View receipt</Link>
              </Button>
            </Result>
          );
        }
        if (payment.onHold) {
          return (
            <Result
              icon={ClockIcon}
              tone="text-wait"
              title="Payment under review"
              text={`We received your payment for ${payment.requestNumber}, and our team has to review it. Please do not pay again.`}
            >
              {toRequest}
            </Result>
          );
        }
        if (payment.status === "FAILED") {
          return (
            <Result
              icon={CircleXIcon}
              tone="text-bad"
              title={payment.failureReason === "CANCELLED" ? "Payment cancelled" : "Payment not completed"}
              text={failureText(payment)}
            >
              {canRetry(payment) && <PayButton requestId={payment.requestId}>Try again</PayButton>}
              {toRequest}
            </Result>
          );
        }
        return (
          <Result
            icon={ClockIcon}
            tone="text-wait"
            title="Waiting for SSLCommerz"
            text="SSLCommerz has not confirmed this payment yet. This can take a minute."
          >
            <CheckPayment id={payment.id} />
            {toRequest}
          </Result>
        );
      }}
    </Loaded>
  );
}

/** SSLCommerz sends the customer back here. What it says comes from the API, never from the address. */
export function PaymentResult() {
  const id = useSearchParams().get("payment");
  if (id) return <PaymentOutcome id={id} />;
  return (
    <Result
      icon={ClockIcon}
      tone="text-wait"
      title="We could not find this payment"
      text="Look for it in your payment history."
    >
      <Button asChild size="lg">
        <Link href="/dashboard/payments">Open payments</Link>
      </Button>
    </Result>
  );
}
