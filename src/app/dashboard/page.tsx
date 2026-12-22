import type { Metadata } from "next";
import { CustomerOverview } from "@/components/customer/customer-overview";

export const metadata: Metadata = { title: "Overview" };

export default function Page() {
  return <CustomerOverview />;
}
