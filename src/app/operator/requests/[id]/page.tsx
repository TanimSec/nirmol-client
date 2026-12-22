import type { Metadata } from "next";
import { OperatorRequest } from "@/components/operator/operator-request";

export const metadata: Metadata = { title: "Request details" };

export default function Page() {
  return <OperatorRequest />;
}
