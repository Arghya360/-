// ============================================================
// src/services/deliveryService.ts
// ============================================================
import { api } from "@/lib/api";

export interface DeliveryStaff {
  id: string;
  name: string;
  phone: string;
  email: string;
}

export interface DeliveryAssignment {
  id: string;
  order_id: string;
  staff_id: string;
  staff?: DeliveryStaff;
  status: string;
  created_at: string;
}

export const deliveryService = {
  getStaff: () => api.get<DeliveryStaff[]>("/delivery/staff"),
  addStaff: (data: Omit<DeliveryStaff, "id">) => api.post<DeliveryStaff>("/delivery/staff", data),
  deleteStaff: (id: string) => api.delete(`/delivery/staff/${id}`),
  getAssignments: () => api.get<DeliveryAssignment[]>("/delivery/assignments"),
  assignOrder: (order_id: string, staff_id: string) =>
    api.post("/delivery/assignments", { order_id, staff_id }),
};
