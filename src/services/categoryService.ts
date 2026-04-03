import { supabase } from "@/lib/supabase";
import type { Category } from "@/models/Product";

export const categoryService = {
  getAll: async (): Promise<Category[]> => {
    const { data, error } = await supabase.from('categories').select('*');
    if (error) throw new Error(error.message);
    return data;
  },
  
  create: async (payload: { name: string; name_bn?: string; emoji?: string }): Promise<Category> => {
    const { data, error } = await supabase.from('categories').insert([payload]).select().single();
    if (error) throw new Error(error.message);
    return data;
  },
  
  update: async (id: string, payload: Partial<Category>): Promise<Category> => {
    const { data, error } = await supabase.from('categories').update(payload).eq('id', id).select().single();
    if (error) throw new Error(error.message);
    return data;
  },
  
  delete: async (id: string): Promise<void> => {
    const { error } = await supabase.from('categories').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },
};
