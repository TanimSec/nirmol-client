import type { Metadata } from "next";
import { CentersPage } from "@/components/admin/centers-page";

export const metadata: Metadata = { title: "Recycling centers" };

export default function Page() {
  return <CentersPage />;
}
