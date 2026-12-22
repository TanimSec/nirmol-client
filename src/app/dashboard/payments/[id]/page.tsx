import type { Metadata } from "next";
import { PaymentDetails } from "@/components/customer/payment-details";

export const metadata: Metadata = { title: "Payment details" };

export default function Page() {
  return <PaymentDetails />;
}
