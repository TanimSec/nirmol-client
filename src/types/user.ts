export const ROLES = ["CUSTOMER", "OPERATOR", "ADMIN"] as const;
export type Role = (typeof ROLES)[number];

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
  phone: string | null;
  role: Role;
  mustChangePassword: boolean;
}

export const homeFor: Record<Role, string> = {
  CUSTOMER: "/dashboard",
  OPERATOR: "/operator/dashboard",
  ADMIN: "/admin/dashboard",
};
