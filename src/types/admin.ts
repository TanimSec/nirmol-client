import type { Area, Category } from "./catalog";
import type { OperatorStats } from "./stats";
import type { CurrentUser } from "./user";

interface Managed {
  isActive: boolean;
  createdAt: string;
}

export type AdminCategory = Category & Managed;
export type AdminArea = Area & Managed;

export interface Center {
  id: string;
  name: string;
  address: string;
  /** Empty means every category. */
  acceptedCategories: string[];
}
export type AdminCenter = Center & Managed;

export interface Operator extends CurrentUser {
  status: "ACTIVE" | "INACTIVE";
  createdAt: string;
}
export type OperatorRow = Operator & { totalRequests: number; openRequests: number };
export type OperatorDetails = Operator & { stats: OperatorStats };
