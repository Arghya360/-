// ============================================================
// src/pages/admin/AdminDelivery.tsx
// ============================================================
import { useEffect, useState } from "react";
import { deliveryService, type DeliveryStaff, type DeliveryAssignment } from "@/services/deliveryService";
import type { Order } from "@/models/Order";
import { orderService } from "@/services/orderService";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminDelivery() {
  const [staff, setStaff] = useState<DeliveryStaff[]>([]);
  const [assignments, setAssignments] = useState<DeliveryAssignment[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });

  useEffect(() => { load(); }, []);

  const load = async () => {
    try {
      const [s, a, o] = await Promise.all([
        deliveryService.getStaff(),
        deliveryService.getAssignments(),
        orderService.getAll(),
      ]);
      setStaff(s);
      setAssignments(a);
      // Only show orders that need delivery
      setOrders(o.filter((ord) => ord.status === "processing" || ord.status === "shipped"));
    } catch { toast.error("Failed to load delivery data"); }
  };

  const addStaff = async () => {
    if (!form.name || !form.phone) { toast.error("Name and phone required"); return; }
    try {
      await deliveryService.addStaff(form);
      toast.success("Staff added");
      setDialogOpen(false);
      setForm({ name: "", phone: "", email: "" });
      load();
    } catch (e: any) { toast.error(e.message); }
  };

  const deleteStaff = async (id: string) => {
    if (!confirm("Delete this staff member?")) return;
    try { await deliveryService.deleteStaff(id); toast.success("Deleted"); load(); }
    catch (e: any) { toast.error(e.message); }
  };

  const assignOrder = async (orderId: string, staffId: string) => {
    if (!staffId) return;
    try { await deliveryService.assignOrder(orderId, staffId); toast.success("Order assigned"); load(); }
    catch (e: any) { toast.error(e.message); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Delivery</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setForm({ name: "", phone: "", email: "" })}>
              <Plus className="mr-2 h-4 w-4" />Add Staff
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Add Delivery Staff</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <Input placeholder="Full name *" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <Input placeholder="Phone *" value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              <Input placeholder="Email" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <Button onClick={addStaff} className="w-full">Add Staff</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-0">
            <div className="p-4 border-b font-semibold">Delivery Staff ({staff.length})</div>
            {staff.length === 0 ? (
              <p className="p-4 text-muted-foreground text-sm">No staff added yet</p>
            ) : (
              staff.map((s) => (
                <div key={s.id} className="p-3 border-b flex justify-between items-center">
                  <div>
                    <p className="font-medium">{s.name}</p>
                    <p className="text-xs text-muted-foreground">{s.phone} · {s.email}</p>
                  </div>
                  <Button size="sm" variant="ghost" className="text-destructive" onClick={() => deleteStaff(s.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            <div className="p-4 border-b font-semibold">Assign Orders</div>
            {orders.length === 0 ? (
              <p className="p-4 text-muted-foreground text-sm">No orders to assign</p>
            ) : (
              orders.map((o) => (
                <div key={o.id} className="p-3 border-b flex justify-between items-center">
                  <span className="text-sm font-mono">#{o.id.slice(0, 8)}</span>
                  <select
                    className="text-xs border rounded p-1"
                    defaultValue=""
                    onChange={(e) => assignOrder(o.id, e.target.value)}
                  >
                    <option value="">Assign to...</option>
                    {staff.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="p-4 border-b font-semibold">Assignments</div>
          {assignments.length === 0 ? (
            <p className="p-4 text-muted-foreground text-sm">No assignments yet</p>
          ) : (
            assignments.map((a) => (
              <div key={a.id} className="p-3 border-b flex justify-between items-center text-sm">
                <span>Order #{a.order_id.slice(0, 8)} → {a.staff?.name || "Unknown"}</span>
                <Badge>{a.status}</Badge>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
