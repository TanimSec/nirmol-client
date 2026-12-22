import type { StreamColor } from "@/lib/streams";

export const REQUEST_STATUSES = [
  "REQUESTED",
  "APPROVED",
  "SCHEDULED",
  "COLLECTED",
  "AWAITING_PAYMENT",
  "PAID",
  "COMPLETED",
  "REJECTED",
  "CANCELLED",
] as const;
export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export const PAYMENT_STATUSES = ["UNPAID", "PENDING", "PAID", "FAILED"] as const;
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export interface RequestSummary {
  id: string;
  requestNumber: string;
  createdAt: string;
  categories: { name: string; streamColor: StreamColor; kg: number }[];
  status: RequestStatus;
  paymentStatus: PaymentStatus;
  /** Final fee once weighed, otherwise the estimate. */
  fee: number;
  isFinalFee: boolean;
}
