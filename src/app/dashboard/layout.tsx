import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell user={{ name: "Sample Customer", roleLabel: "Customer" }}>
      {children}
    </DashboardShell>
  );
}
