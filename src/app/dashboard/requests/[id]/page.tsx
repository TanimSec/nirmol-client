import type { Metadata } from "next";
import { CustomerRequest } from "@/components/customer/customer-request";

export const metadata: Metadata = { title: "Request details" };

export default function Page() {
  return <CustomerRequest />;
}
