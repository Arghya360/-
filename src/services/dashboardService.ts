import { supabase } from "@/lib/supabase";

export interface DashboardStats {
  revenue: number;
  orders: number;
  customers: number;
  pending: number;
  low_stock: number;
  growth_percent: number;
}

export interface RecentOrder {
  id: string;
  total: number;
  status: string;
  created_at: string;
}

export interface TopProduct {
  id: string;
  name: string;
  price: number;
  stock: number;
}

export interface DashboardData {
  stats: DashboardStats;
  recent_orders: RecentOrder[];
  top_products: TopProduct[];
}

export const dashboardService = {
  getData: async (): Promise<DashboardData> => {
    const { data: orders } = await supabase.from('orders').select('id, total, status, created_at').order('created_at', { ascending: false });
    const { data: customers } = await supabase.from('profiles').select('id').eq('role', 'user');
    const { data: products } = await supabase.from('products').select('id, name, price, stock').order('stock', { ascending: true });

    const safeOrders = orders || [];
    const safeProducts = products || [];

    const revenue = safeOrders.reduce((sum, order) => sum + Number(order.total), 0);
    const pendingOrders = safeOrders.filter(o => o.status === 'pending').length;
    const lowStock = safeProducts.filter(p => p.stock < 10).length;

    const recentOrders = safeOrders.slice(0, 5) as RecentOrder[];
    const topProducts = safeProducts.slice(0, 5) as TopProduct[];

    return {
      stats: {
        revenue,
        orders: safeOrders.length,
        customers: customers?.length || 0,
        pending: pendingOrders,
        low_stock: lowStock,
        growth_percent: 12, // Dummy value since calculating growth involves time series
      },
      recent_orders: recentOrders,
      top_products: topProducts,
    };
  },
};
