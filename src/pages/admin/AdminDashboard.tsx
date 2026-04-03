// ============================================================
// src/pages/admin/AdminDashboard.tsx
// ============================================================
import { useEffect, useState } from "react";
import { dashboardService, type DashboardData } from "@/services/dashboardService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, ShoppingCart, Users, Clock, AlertTriangle, TrendingUp } from "lucide-react";
import { toast } from "sonner";

const defaultData: DashboardData = {
  stats: { revenue: 0, orders: 0, customers: 0, pending: 0, low_stock: 0, growth_percent: 0 },
  recent_orders: [],
  top_products: [],
};

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData>(defaultData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardService
      .getData()
      .then(setData)
      .catch(() => toast.error("Failed to load dashboard"))
      .finally(() => setLoading(false));
  }, []);

  const { stats, recent_orders, top_products } = data;

  const statCards = [
    { title: "Total Revenue", value: `৳${stats.revenue.toLocaleString()}`, icon: DollarSign, color: "text-green-600" },
    { title: "Total Orders", value: stats.orders, icon: ShoppingCart, color: "text-blue-600" },
    { title: "Customers", value: stats.customers, icon: Users, color: "text-purple-600" },
    { title: "Pending Orders", value: stats.pending, icon: Clock, color: "text-orange-600" },
    { title: "Low Stock Alerts", value: stats.low_stock, icon: AlertTriangle, color: "text-red-600" },
    { title: "Growth", value: `+${stats.growth_percent}%`, icon: TrendingUp, color: "text-emerald-600" },
  ];

  if (loading) return <div className="flex justify-center p-20"><div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" /></div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((s) => (
          <Card key={s.title}>
            <CardContent className="p-6 flex items-center gap-4">
              <div className={`p-3 rounded-full bg-muted ${s.color}`}>
                <s.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{s.title}</p>
                <p className="text-2xl font-bold">{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Recent Orders</CardTitle></CardHeader>
          <CardContent>
            {recent_orders.length === 0 ? (
              <p className="text-muted-foreground text-sm">No orders yet</p>
            ) : (
              <div className="space-y-3">
                {recent_orders.map((o) => (
                  <div key={o.id} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">#{o.id.slice(0, 8)}</p>
                      <p className="text-xs text-muted-foreground">{new Date(o.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">৳{Number(o.total).toLocaleString()}</p>
                      <Badge variant={o.status === "delivered" ? "default" : "secondary"}>{o.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Top Products</CardTitle></CardHeader>
          <CardContent>
            {top_products.length === 0 ? (
              <p className="text-muted-foreground text-sm">No products yet</p>
            ) : (
              <div className="space-y-3">
                {top_products.map((p) => (
                  <div key={p.id} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{p.name}</p>
                      <p className="text-xs text-muted-foreground">Stock: {p.stock}</p>
                    </div>
                    <p className="font-semibold">৳{Number(p.price).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
