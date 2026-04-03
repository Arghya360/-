// ============================================================
// src/services/couponService.ts
// ============================================================
import { api } from "@/lib/api";

export interface Coupon {
  id: string;
  code: string;
  discount_percent: number;
  max_uses?: number;
  used_count: number;
  is_active: boolean;
  expires_at?: string;
  created_at: string;
}

export interface CouponFormData {
  code: string;
  discount_percent: number;
  max_uses?: number;
  expires_at?: string;
}

export const couponService = {
  getAll: () => api.get<Coupon[]>("/coupons"),
  create: (data: CouponFormData) => api.post<Coupon>("/coupons", data),
  setActive: (id: string, is_active: boolean) =>
    api.patch<Coupon>(`/coupons/${id}`, { is_active }),
  delete: (id: string) => api.delete(`/coupons/${id}`),
  validate: (code: string) => api.post("/coupons/validate", { code }),
};
