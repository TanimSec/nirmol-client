import type { Metadata } from "next";
import { RecyclingPage } from "@/components/operator/recycling-page";

export const metadata: Metadata = { title: "Recycling" };

export default function Page() {
  return <RecyclingPage />;
}
