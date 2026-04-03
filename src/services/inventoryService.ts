// ============================================================
// src/services/inventoryService.ts
// ============================================================
import { api } from "@/lib/api";

export interface InventoryLog {
  id: string;
  product_id: string;
  product_name?: string;
  change_amount: number;
  reason: string;
  created_by?: string;
  created_at: string;
}

export const inventoryService = {
  /** GET /api/inventory/products — products sorted by stock ascending */
  getStockLevels: () => api.get("/inventory/products"),
  /** GET /api/inventory/logs — recent 50 stock change logs */
  getLogs: () => api.get<InventoryLog[]>("/inventory/logs"),
  /** POST /api/inventory/adjust */
  adjustStock: (product_id: string, change_amount: number, reason: string) =>
    api.post("/inventory/adjust", { product_id, change_amount, reason }),
};
