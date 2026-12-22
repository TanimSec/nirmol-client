import {
  CreditCardIcon,
  FactoryIcon,
  LayoutDashboardIcon,
  ListIcon,
  MapPinIcon,
  PlusIcon,
  RecycleIcon,
  ShapesIcon,
  TruckIcon,
  UserIcon,
  type LucideIcon,
} from "lucide-react";
import type { Role } from "@/types/user";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const navFor: Record<Role, NavItem[]> = {
  CUSTOMER: [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboardIcon },
    { href: "/dashboard/request-pickup", label: "Request a pickup", icon: PlusIcon },
    { href: "/dashboard/requests", label: "My requests", icon: ListIcon },
    { href: "/dashboard/payments", label: "Payments", icon: CreditCardIcon },
    { href: "/dashboard/profile", label: "Profile", icon: UserIcon },
  ],
  OPERATOR: [
    { href: "/operator/dashboard", label: "Overview", icon: LayoutDashboardIcon },
    { href: "/operator/requests", label: "Assigned requests", icon: ListIcon },
    { href: "/operator/recycling", label: "Recycling", icon: RecycleIcon },
    { href: "/operator/profile", label: "Profile", icon: UserIcon },
  ],
  ADMIN: [
    { href: "/admin/dashboard", label: "Overview", icon: LayoutDashboardIcon },
    { href: "/admin/requests", label: "Requests", icon: ListIcon },
    { href: "/admin/categories", label: "Waste categories", icon: ShapesIcon },
    { href: "/admin/operators", label: "Operators", icon: TruckIcon },
    { href: "/admin/areas", label: "Service areas", icon: MapPinIcon },
    { href: "/admin/recycling-centers", label: "Recycling centers", icon: FactoryIcon },
    { href: "/admin/profile", label: "Profile", icon: UserIcon },
  ],
};

/** Where each role reads one request. */
export const requestsPathFor: Record<Role, string> = {
  CUSTOMER: "/dashboard/requests",
  OPERATOR: "/operator/requests",
  ADMIN: "/admin/requests",
};
