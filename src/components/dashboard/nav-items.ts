import {
  CreditCardIcon,
  LayoutDashboardIcon,
  ListIcon,
  PlusIcon,
  UserIcon,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const customerNav: NavItem[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboardIcon },
  { href: "/dashboard/request-pickup", label: "Request a pickup", icon: PlusIcon },
  { href: "/dashboard/requests", label: "My requests", icon: ListIcon },
  { href: "/dashboard/payments", label: "Payments", icon: CreditCardIcon },
  { href: "/dashboard/profile", label: "Profile", icon: UserIcon },
];
