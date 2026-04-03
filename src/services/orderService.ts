import { supabase } from "@/lib/supabase";
import type { Order, OrderStatus } from "@/models/Order";

export const orderService = {
  getAll: async (): Promise<Order[]> => {
    const { data, error } = await supabase.from('orders').select('*, items:order_items(*)').order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return data as Order[];
  },

  getMine: async (): Promise<Order[]> => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Not logged in");
    const { data, error } = await supabase.from('orders').select('*, items:order_items(*)').eq('user_id', user.id).order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return data as Order[];
  },

  getById: async (id: string): Promise<Order> => {
    const { data, error } = await supabase.from('orders').select('*, items:order_items(*)').eq('id', id).single();
    if (error) throw new Error(error.message);
    return data as Order;
  },

  create: async (data: Omit<Order, "id" | "created_at" | "updated_at">): Promise<Order> => {
    const { items, ...orderData } = data;
    const { data: order, error } = await supabase.from('orders').insert([orderData]).select().single();
    if (error) throw new Error(error.message);
    
    if (items && items.length > 0) {
      const orderItems = items.map(item => ({ ...item, order_id: order.id }));
      const { error: itemsError } = await supabase.from('order_items').insert(orderItems);
      if (itemsError) throw new Error(itemsError.message);
    }
    
    return this.getById(order.id);
  },

  updateStatus: async (id: string, status: OrderStatus): Promise<Order> => {
    const { data, error } = await supabase.from('orders').update({ status, updated_at: new Date().toISOString() }).eq('id', id).select().single();
    if (error) throw new Error(error.message);
    return data as Order;
  },

  updateTracking: async (id: string, tracking_number: string): Promise<Order> => {
    const { data, error } = await supabase.from('orders').update({ tracking_number, updated_at: new Date().toISOString() }).eq('id', id).select().single();
    if (error) throw new Error(error.message);
    return data as Order;
  },
};
