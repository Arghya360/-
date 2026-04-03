// ============================================================
// src/models/Product.ts
// ============================================================

export interface Category {
  id: string;
  name: string;
  name_bn?: string;
  emoji?: string;
  product_count?: number;
}

export interface Product {
  id: string;
  name: string;
  name_bn: string;
  description: string;
  price: number;
  original_price: number;
  weight: string;
  category_id: string;
  category?: Category;
  stock: number;
  discount: number;
  is_active: boolean;
  is_featured: boolean;
  image_url: string;
  rating?: number;
  reviews?: number;
  created_at?: string;
}

export interface ProductFormData {
  name: string;
  name_bn: string;
  description: string;
  price: number;
  original_price: number;
  weight: string;
  category_id: string;
  stock: number;
  discount: number;
  is_active: boolean;
  is_featured: boolean;
}
