import { cn } from "cn";
import type { PaymentStatus, ProcessingStatus, RequestStatus } from "@/types/request";

const tones = {
  neutral: "bg-wash text-ink",
  info: "bg-info-wash text-info",
  wait: "bg-wait-wash text-wait",
  good: "bg-good-wash text-good",
  bad: "bg-bad-wash text-bad",
};

type Badge = { label: string; tone: keyof typeof tones };

const requestBadges: Record<RequestStatus, Badge> = {
  REQUESTED: { label: "Requested", tone: "neutral" },
  APPROVED: { label: "Approved", tone: "info" },
  SCHEDULED: { label: "Scheduled", tone: "info" },
  COLLECTED: { label: "Collected", tone: "info" },
  AWAITING_PAYMENT: { label: "Awaiting payment", tone: "wait" },
  PAID: { label: "Paid", tone: "good" },
  COMPLETED: { label: "Completed", tone: "good" },
  REJECTED: { label: "Rejected", tone: "bad" },
  CANCELLED: { label: "Cancelled", tone: "neutral" },
};

const paymentBadges: Record<PaymentStatus, Badge> = {
  UNPAID: { label: "Unpaid", tone: "neutral" },
  PENDING: { label: "Payment pending", tone: "wait" },
  PAID: { label: "Paid", tone: "good" },
  FAILED: { label: "Payment failed", tone: "bad" },
};

export function StatusBadge({ label, tone }: Badge) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-1 text-sm leading-none font-medium whitespace-nowrap",
        tones[tone],
      )}
    >
      {label}
    </span>
  );
}

export const RequestStatusBadge = ({ status }: { status: RequestStatus }) => (
  <StatusBadge {...requestBadges[status]} />
);

export const PaymentStatusBadge = ({ status }: { status: PaymentStatus }) => (
  <StatusBadge {...paymentBadges[status]} />
);

export const requestStatusLabel = (status: RequestStatus) => requestBadges[status].label;

export const ProcessingBadge = ({ status }: { status: ProcessingStatus }) =>
  status === "PROCESSED" ? (
    <StatusBadge label="Processed" tone="good" />
  ) : (
    <StatusBadge label="Pending" tone="neutral" />
  );

export const ActiveBadge = ({ isActive }: { isActive: boolean }) =>
  isActive ? <StatusBadge label="Active" tone="good" /> : <StatusBadge label="Inactive" tone="neutral" />;
