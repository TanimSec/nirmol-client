// shortcut: temporary data for the design preview, delete in Phase 4 when pages read the API.
import type { RequestSummary } from "@/types/request";

const paper = { name: "Paper", streamColor: "paper" } as const;
const metal = { name: "Metal", streamColor: "metal" } as const;
const glass = { name: "Glass", streamColor: "glass" } as const;
const plastic = { name: "Plastic", streamColor: "plastic" } as const;
const ewaste = { name: "E-waste", streamColor: "ewaste" } as const;
const organic = { name: "Organic", streamColor: "organic" } as const;

export const sampleRequests: RequestSummary[] = [
  { id: "1", requestNumber: "NRM-2026-000148", createdAt: "2026-12-20", categories: [{ ...plastic, kg: 9.5 }, { ...paper, kg: 14 }], status: "AWAITING_PAYMENT", paymentStatus: "UNPAID", fee: 310.5, isFinalFee: true },
  { id: "2", requestNumber: "NRM-2026-000143", createdAt: "2026-12-18", categories: [{ ...ewaste, kg: 4 }, { ...metal, kg: 7 }], status: "SCHEDULED", paymentStatus: "UNPAID", fee: 286, isFinalFee: false },
  { id: "3", requestNumber: "NRM-2026-000139", createdAt: "2026-12-15", categories: [{ ...organic, kg: 12 }], status: "REQUESTED", paymentStatus: "UNPAID", fee: 96, isFinalFee: false },
  { id: "4", requestNumber: "NRM-2026-000121", createdAt: "2026-12-02", categories: [{ ...glass, kg: 11 }, { ...metal, kg: 3.5 }, { ...plastic, kg: 6 }], status: "PAID", paymentStatus: "PAID", fee: 307, isFinalFee: true },
  { id: "5", requestNumber: "NRM-2026-000097", createdAt: "2026-11-14", categories: [{ ...paper, kg: 22 }, { ...plastic, kg: 8 }], status: "COMPLETED", paymentStatus: "PAID", fee: 384, isFinalFee: true },
];

export const sampleStats = {
  totalRequests: 14,
  pendingRequests: 1,
  scheduledPickups: 1,
  completedCollections: 9,
  totalCollectedKg: 214.5,
  totalPaid: 3182,
  byStatus: { REQUESTED: 1, APPROVED: 0, SCHEDULED: 1, COLLECTED: 0, AWAITING_PAYMENT: 1, PAID: 1, COMPLETED: 9, REJECTED: 0, CANCELLED: 1 },
};
