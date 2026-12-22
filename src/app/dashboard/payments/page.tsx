import type { Metadata } from "next";
import { PaymentHistory } from "@/components/customer/payment-history";

export const metadata: Metadata = { title: "Payments" };

export default function Page() {
  return <PaymentHistory />;
}
