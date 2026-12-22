import type { StreamColor } from "@/lib/streams";
import type { RequestStatus } from "./request";

export interface Weights {
  collectedKg: number;
  recyclableKg: number;
  nonRecyclableKg: number;
}

export type StatusCounts = Record<RequestStatus, number>;

export interface CategoryWeight extends Weights {
  id: string;
  name: string;
  streamColor: StreamColor;
}

export interface CustomerStats extends Weights {
  totalRequests: number;
  pendingRequests: number;
  scheduledPickups: number;
  completedRequests: number;
  amountPaid: number;
  byStatus: StatusCounts;
}

export interface OperatorStats extends Weights {
  totalAssigned: number;
  newRequests: number;
  scheduledPickups: number;
  collectedRequests: number;
  completedRequests: number;
  byStatus: StatusCounts;
  byCategory: CategoryWeight[];
  monthly: { month: string; pickups: number; collectedKg: number }[];
}

export interface AdminStats extends Weights {
  customers: number;
  operators: number;
  totalRequests: number;
  pendingRequests: number;
  scheduledPickups: number;
  completedRequests: number;
  revenue: number;
  byStatus: StatusCounts;
}

export interface AdminAnalytics {
  monthly: { month: string; requests: number; pickups: number; collectedKg: number; revenue: number }[];
  byCategory: CategoryWeight[];
  areas: {
    id: string;
    name: string;
    city: string;
    requests: number;
    completed: number;
    collectedKg: number;
    revenue: number;
  }[];
  centers: (Weights & { id: string; name: string; batches: number; recoveryRate: number })[];
}
