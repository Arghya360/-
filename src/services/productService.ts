import { supabase } from "@/lib/supabase";
import type { Product, ProductFormData } from "@/models/Product";

export const productService = {
  getAll: async (): Promise<Product[]> => {
    const { data, error } = await supabase.from('products').select('*, category:categories(*)');
    if (error) throw new Error(error.message);
    return data;
  },

  getById: async (id: string): Promise<Product> => {
    const { data, error } = await supabase.from('products').select('*, category:categories(*)').eq('id', id).single();
    if (error) throw new Error(error.message);
    return data;
  },

  getFeatured: async (): Promise<Product[]> => {
    const { data, error } = await supabase.from('products').select('*, category:categories(*)').eq('is_featured', true);
    if (error) throw new Error(error.message);
    return data;
  },

  getByCategory: async (categoryId: string): Promise<Product[]> => {
    const { data, error } = await supabase.from('products').select('*, category:categories(*)').eq('category_id', categoryId);
    if (error) throw new Error(error.message);
    return data;
  },

  create: async (payload: ProductFormData): Promise<Product> => {
    const { data, error } = await supabase.from('products').insert([payload]).select().single();
    if (error) throw new Error(error.message);
    return data;
  },

  update: async (id: string, payload: Partial<ProductFormData>): Promise<Product> => {
    const { data, error } = await supabase.from('products').update(payload).eq('id', id).select().single();
    if (error) throw new Error(error.message);
    return data;
  },

  delete: async (id: string): Promise<void> => {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },

  uploadImage: async (id: string, file: File): Promise<{ image_url: string }> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${id}-${Math.random()}.${fileExt}`;
    const filePath = `product_images/${fileName}`;

    const { error: uploadError } = await supabase.storage.from('images').upload(filePath, file);
    if (uploadError) throw new Error(uploadError.message);

    const { data } = supabase.storage.from('images').getPublicUrl(filePath);
    return { image_url: data.publicUrl };
  },
};
