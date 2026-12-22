import type { Metadata } from "next";
import { AdminRequest } from "@/components/admin/admin-request";

export const metadata: Metadata = { title: "Request details" };

export default function Page() {
  return <AdminRequest />;
}
