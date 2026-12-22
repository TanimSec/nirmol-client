import { RoleLayout } from "@/components/dashboard/role-layout";

export default function OperatorLayout({ children }: { children: React.ReactNode }) {
  return <RoleLayout role="OPERATOR">{children}</RoleLayout>;
}
