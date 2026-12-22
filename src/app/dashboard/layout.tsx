import { Suspense } from "react";
import { ChatAssistant } from "@/components/chat/chat-assistant";
import { DashboardLoading } from "@/components/dashboard/dashboard-loading";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireRole } from "@/lib/session";

async function CustomerShell({ children }: { children: React.ReactNode }) {
  const user = await requireRole("CUSTOMER");
  return <DashboardShell user={{ name: user.name, roleLabel: "Customer" }}>{children}</DashboardShell>;
}

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <CustomerShell>{children}</CustomerShell>
      <ChatAssistant />
    </Suspense>
  );
}
