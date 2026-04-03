// ============================================================
// src/services/reportsService.ts
// ============================================================
import { api } from "@/lib/api";

export interface ReportStats {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  avgOrder: number;
  deliveredOrders: number;
  cancelledOrders: number;
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
}

export interface ReportData {
  stats: ReportStats;
  monthly: MonthlyRevenue[];
}

export const reportsService = {
  getData: () => api.get<ReportData>("/admin/reports"),
};
