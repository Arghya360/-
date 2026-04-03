// ============================================================
// src/services/blogService.ts
// ============================================================
import { api } from "@/lib/api";

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  image_url?: string;
  is_published: boolean;
  author_id?: string;
  created_at: string;
}

export interface BlogFormData {
  title: string;
  content: string;
  image_url?: string;
  is_published: boolean;
}

export const blogService = {
  getAll: () => api.get<BlogPost[]>("/blog"),
  create: (data: BlogFormData) => api.post<BlogPost>("/blog", data),
  update: (id: string, data: Partial<BlogFormData>) =>
    api.put<BlogPost>(`/blog/${id}`, data),
  delete: (id: string) => api.delete(`/blog/${id}`),
};
