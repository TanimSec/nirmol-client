import type { Metadata } from "next";
import { AreasPage } from "@/components/admin/areas-page";

export const metadata: Metadata = { title: "Service areas" };

export default function Page() {
  return <AreasPage />;
}
