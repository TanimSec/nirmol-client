import type { Metadata } from "next";
import { PaymentResult } from "@/components/customer/payment-result";

export const metadata: Metadata = { title: "Payment result" };

export default function Page() {
  return <PaymentResult />;
}
