import type { Metadata } from "next";
import { AdminRequests } from "@/components/admin/admin-requests";

export const metadata: Metadata = { title: "Collection requests" };

export default function Page() {
  return <AdminRequests />;
}
