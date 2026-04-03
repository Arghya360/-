// ============================================================
// src/services/settingsService.ts
// ============================================================
import { api } from "@/lib/api";

export interface SiteSetting {
  key: string;
  value: string;
}

export const settingsService = {
  getAll: () => api.get<SiteSetting[]>("/settings"),
  saveAll: (settings: Record<string, string>) =>
    api.put("/settings", { settings }),
};
