import type { Payment } from "@/types/payment";

const reasons: Record<NonNullable<Payment["failureReason"]>, string> = {
  FAILED: "SSLCommerz could not complete the payment.",
  CANCELLED: "You left the payment page before paying.",
  EXPIRED: "This attempt ran out of time or was replaced by a newer one.",
  GATEWAY_ERROR: "SSLCommerz could not open a payment page.",
  DUPLICATE: "This request was already paid. Our team has been told to refund this second payment.",
  REJECTED: "Our team could not accept this payment after a review.",
};

export const failureText = ({ failureReason }: Payment) => reasons[failureReason ?? "FAILED"];

/** After these, a new attempt makes sense. A duplicate is already paid. */
export const canRetry = ({ status, failureReason }: Payment) =>
  status === "FAILED" && failureReason !== "DUPLICATE" && failureReason !== "EXPIRED";

/** SSLCommerz sends "BKASH-BKash" or "VISA-Dutch Bangla". A repeated name is shown once. */
export function methodText({ method, status }: Pick<Payment, "method" | "status">) {
  if (!method) return status === "PAID" ? "SSLCommerz" : "None";
  const [type, ...rest] = method.split("-");
  const bank = rest.join("-").trim();
  if (!bank) return type;
  return type.toLowerCase() === bank.toLowerCase() ? bank : `${type}, ${bank}`;
}
