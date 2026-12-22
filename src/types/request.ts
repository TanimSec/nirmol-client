import type { StreamColor } from "@/lib/streams";
import type { Role } from "./user";

export const REQUEST_STATUSES = [
  "REQUESTED",
  "APPROVED",
  "SCHEDULED",
  "COLLECTED",
  "AWAITING_PAYMENT",
  "PAID",
  "COMPLETED",
  "REJECTED",
  "CANCELLED",
] as const;
export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export const PAYMENT_STATUSES = ["UNPAID", "PENDING", "PAID", "FAILED"] as const;
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export type ProcessingStatus = "PENDING" | "PROCESSED";

export interface Person {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface RequestItem {
  id: string;
  category: string;
  name: string;
  categoryImage: string;
  streamColor: StreamColor;
  /** The price on the day of the request. */
  unitPrice: number;
  estimatedKg: number;
  description?: string;
  wasteImage?: string;
  actualKg?: number;
  recycling: {
    status: ProcessingStatus;
    recyclableKg?: number;
    nonRecyclableKg?: number;
    center?: { id: string; name: string };
    notes?: string;
    processedAt?: string;
  };
}

export interface CollectionRequest {
  id: string;
  requestNumber: string;
  customer: Person;
  operator?: Person;
  items: RequestItem[];
  pickup: {
    address: string;
    area: { id: string; name: string; city: string };
    preferredDate: string;
    preferredSlot: string;
    instructions?: string;
  };
  schedule?: { date: string; slot: string };
  collected?: { date: string; proofImage?: string; notes?: string };
  estimatedFee: number;
  finalFee?: number;
  status: RequestStatus;
  paymentStatus: PaymentStatus;
  rejectionReason?: string;
  statusHistory: { status: RequestStatus; at: string; byRole: Role | "SYSTEM"; note?: string }[];
  createdAt: string;
}

/** Until collection starts, a request can still be cancelled, rejected or given to someone else. */
export const isBeforeCollection = (status: RequestStatus) =>
  status === "REQUESTED" || status === "APPROVED" || status === "SCHEDULED";
