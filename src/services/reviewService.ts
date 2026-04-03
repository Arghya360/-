// ============================================================
// src/services/reviewService.ts
// ============================================================
import { api } from "@/lib/api";

export interface Review {
  id: string;
  product_id: string;
  product_name?: string;
  user_id?: string;
  rating: number;
  comment: string;
  is_approved: boolean;
  admin_reply?: string;
  created_at: string;
}

export const reviewService = {
  getAll: () => api.get<Review[]>("/reviews"),
  setApproved: (id: string, is_approved: boolean) =>
    api.patch<Review>(`/reviews/${id}`, { is_approved }),
  addReply: (id: string, admin_reply: string) =>
    api.patch<Review>(`/reviews/${id}`, { admin_reply }),
};
