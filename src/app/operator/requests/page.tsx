import type { Metadata } from "next";
import { OperatorRequests } from "@/components/operator/operator-requests";

export const metadata: Metadata = { title: "Assigned requests" };

export default function Page() {
  return <OperatorRequests />;
}
