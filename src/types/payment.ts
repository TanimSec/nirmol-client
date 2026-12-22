import type { PaymentStatus } from "./request";

export interface Payment {
  id: string;
  tranId: string;
  requestId: string;
  requestNumber: string;
  amount: number;
  status: Exclude<PaymentStatus, "UNPAID">;
  failureReason:
    | "FAILED"
    | "CANCELLED"
    | "EXPIRED"
    | "GATEWAY_ERROR"
    | "DUPLICATE"
    | "REJECTED"
    | null;
  /** Paid, but SSLCommerz marked it as risky and our team has to review it. */
  onHold: boolean;
  method: string | null;
  bankTranId: string | null;
  paidAt: string | null;
  createdAt: string;
}
