import type { Metadata } from "next";
import { PickupForm } from "@/components/customer/pickup-form/pickup-form";

export const metadata: Metadata = { title: "Request a pickup" };

export default function Page() {
  return <PickupForm />;
}
