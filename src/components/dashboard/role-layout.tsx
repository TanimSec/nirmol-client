import { Suspense } from "react";
import { requireRole } from "@/lib/session";
import type { Role } from "@/types/user";
import { DashboardLoading } from "./dashboard-loading";
import { DashboardProviders } from "./dashboard-providers";
import { DashboardShell } from "./dashboard-shell";

async function Guarded({ role, children }: { role: Role; children: React.ReactNode }) {
  const user = await requireRole(role);
  return (
    <DashboardProviders user={user}>
      <DashboardShell>{children}</DashboardShell>
    </DashboardProviders>
  );
}

/** Every page of one role: checks the session, then shows the shell. */
export function RoleLayout(props: { role: Role; children: React.ReactNode }) {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <Guarded {...props} />
    </Suspense>
  );
}
