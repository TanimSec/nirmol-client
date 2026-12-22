import type { Metadata } from "next";
import { CustomerRequests } from "@/components/customer/customer-requests";

export const metadata: Metadata = { title: "My requests" };

export default function Page() {
  return <CustomerRequests />;
}
