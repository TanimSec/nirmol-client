import type { Metadata } from "next";
import { OperatorDetailsPage } from "@/components/admin/operator-details";

export const metadata: Metadata = { title: "Operator details" };

export default function Page() {
  return <OperatorDetailsPage />;
}
