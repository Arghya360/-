// ============================================================
// src/pages/admin/AdminReports.tsx
// ============================================================
import { useEffect, useState } from "react";
import { reportsService, type ReportData } from "@/services/reportsService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

const defaultData: ReportData = {
  stats: { totalRevenue: 0, totalOrders: 0, totalCustomers: 0, avgOrder: 0, deliveredOrders: 0, cancelledOrders: 0 },
  monthly: [],
};

export default function AdminReports() {
  const [data, setData] = useState<ReportData>(defaultData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportsService.getData()
      .then(setData)
      .catch(() => toast.error("Failed to load reports"))
      .finally(() => setLoading(false));
  }, []);

  const { stats, monthly } = data;

  const cards = [
    { title: "Total Revenue", value: `৳${stats.totalRevenue.toLocaleString()}` },
    { title: "Total Orders", value: stats.totalOrders },
    { title: "Total Customers", value: stats.totalCustomers },
    { title: "Avg Order Value", value: `৳${stats.avgOrder.toFixed(0)}` },
    { title: "Delivered Orders", value: stats.deliveredOrders },
    { title: "Cancelled Orders", value: stats.cancelledOrders },
  ];

  if (loading) {
    return (
      <div className="flex justify-center p-20">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Reports</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map((c) => (
          <Card key={c.title}>
            <CardContent className="p-6 text-center">
              <p className="text-sm text-muted-foreground">{c.title}</p>
              <p className="text-3xl font-bold mt-1">{c.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle>Monthly Revenue</CardTitle></CardHeader>
        <CardContent>
          {monthly.length === 0 ? (
            <p className="text-muted-foreground text-sm">No data yet</p>
          ) : (
            <div className="space-y-3">
              {monthly.map((d) => (
                <div key={d.month} className="flex items-center gap-3">
                  <span className="w-24 text-sm shrink-0">{d.month}</span>
                  <div className="flex-1 bg-muted rounded-full h-6 overflow-hidden">
                    <div
                      className="bg-primary h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (d.revenue / (stats.totalRevenue || 1)) * 100)}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium w-28 text-right">
                    ৳{d.revenue.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
