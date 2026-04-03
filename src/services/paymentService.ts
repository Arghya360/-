// ============================================================
// src/services/paymentService.ts
// ============================================================
import { api } from "@/lib/api";

export type PaymentStatus = "pending" | "completed" | "failed" | "refunded";

export interface Payment {
  id: string;
  order_id: string;
  amount: number;
  method?: string;
  status: PaymentStatus;
  transaction_id?: string;
  created_at: string;
}

export const paymentService = {
  getAll: () => api.get<Payment[]>("/payments"),
  updateStatus: (id: string, status: PaymentStatus) =>
    api.patch<Payment>(`/payments/${id}/status`, { status }),
};
