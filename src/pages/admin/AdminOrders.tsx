// ============================================================
// src/pages/admin/AdminOrders.tsx
// ============================================================
import { useEffect, useState } from "react";
import { orderService } from "@/services/orderService";
import type { Order, OrderStatus } from "@/models/Order";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Eye, Search } from "lucide-react";
import { toast } from "sonner";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Order | null>(null);

  useEffect(() => { load(); }, []);

  const load = async () => {
    try {
      const data = await orderService.getAll();
      setOrders(data);
    } catch { toast.error("Failed to load orders"); }
  };

  const updateStatus = async (id: string, status: OrderStatus) => {
    try {
      await orderService.updateStatus(id, status);
      toast.success(`Status updated to ${status}`);
      load();
      if (selected?.id === id) setSelected((s) => s ? { ...s, status } : s);
    } catch (e: any) { toast.error(e.message); }
  };

  const updateTracking = async (id: string, tracking: string) => {
    try {
      await orderService.updateTracking(id, tracking);
      toast.success("Tracking number saved");
      load();
    } catch (e: any) { toast.error(e.message); }
  };

  const filtered = orders.filter((o) =>
    o.id.includes(search) || (o.tracking_number || "").includes(search)
  );

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Orders</h1>
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search by order ID or tracking..." value={search}
          onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left p-3">Order ID</th>
                  <th className="text-left p-3">Date</th>
                  <th className="text-left p-3">Total</th>
                  <th className="text-left p-3">Status</th>
                  <th className="text-left p-3">Payment</th>
                  <th className="text-left p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((o) => (
                  <tr key={o.id} className="border-t hover:bg-muted/30">
                    <td className="p-3 font-mono text-xs">#{o.id.slice(0, 8)}</td>
                    <td className="p-3">{new Date(o.created_at).toLocaleDateString()}</td>
                    <td className="p-3 font-semibold">৳{Number(o.total).toLocaleString()}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[o.status] || ""}`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <Badge variant={o.payment_status === "completed" ? "default" : "secondary"}>
                        {o.payment_status}
                      </Badge>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-1">
                        <Button size="sm" variant="ghost" onClick={() => setSelected(o)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <select
                          className="text-xs border rounded p-1"
                          value={o.status}
                          onChange={(e) => updateStatus(o.id, e.target.value as OrderStatus)}
                        >
                          {["pending","processing","shipped","delivered","cancelled"].map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">No orders found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Order #{selected?.id.slice(0, 8)}</DialogTitle></DialogHeader>
          {selected && (
            <div className="space-y-3 text-sm">
              <p><strong>Status:</strong> {selected.status}</p>
              <p><strong>Total:</strong> ৳{Number(selected.total).toLocaleString()}</p>
              <p><strong>Payment:</strong> {selected.payment_status} ({selected.payment_method || "N/A"})</p>
              <p><strong>Date:</strong> {new Date(selected.created_at).toLocaleString()}</p>
              <div>
                <label className="text-xs font-medium block mb-1">Tracking Number</label>
                <Input
                  defaultValue={selected.tracking_number || ""}
                  onBlur={(e) => updateTracking(selected.id, e.target.value)}
                  placeholder="Enter tracking number..."
                />
              </div>
              {selected.shipping_address && (
                <div>
                  <p className="font-medium mb-1">Shipping Address:</p>
                  <div className="bg-muted p-3 rounded text-xs space-y-1">
                    <p>{selected.shipping_address.name} · {selected.shipping_address.phone}</p>
                    <p>{selected.shipping_address.address}</p>
                    <p>{selected.shipping_address.city}</p>
                  </div>
                </div>
              )}
              {selected.items?.length > 0 && (
                <div>
                  <p className="font-medium mb-1">Items:</p>
                  <div className="space-y-1">
                    {selected.items.map((item, i) => (
                      <div key={i} className="flex justify-between text-xs bg-muted/50 p-2 rounded">
                        <span>{item.product_name} × {item.quantity}</span>
                        <span>৳{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
