// ============================================================
// src/pages/admin/AdminCoupons.tsx
// ============================================================
import { useEffect, useState } from "react";
import { couponService, type Coupon } from "@/services/couponService";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

const emptyForm = { code: "", discount_percent: "", max_uses: "", expires_at: "" };

export default function AdminCoupons() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => { load(); }, []);

  const load = async () => {
    try { setCoupons(await couponService.getAll()); }
    catch { toast.error("Failed to load coupons"); }
  };

  const addCoupon = async () => {
    if (!form.code || !form.discount_percent) { toast.error("Code and discount % required"); return; }
    try {
      await couponService.create({
        code: form.code.toUpperCase(),
        discount_percent: Number(form.discount_percent),
        max_uses: form.max_uses ? Number(form.max_uses) : undefined,
        expires_at: form.expires_at || undefined,
      });
      toast.success("Coupon created");
      setDialogOpen(false);
      setForm(emptyForm);
      load();
    } catch (e: any) { toast.error(e.message); }
  };

  const toggleActive = async (id: string, val: boolean) => {
    try { await couponService.setActive(id, val); load(); }
    catch (e: any) { toast.error(e.message); }
  };

  const deleteCoupon = async (id: string) => {
    if (!confirm("Delete this coupon?")) return;
    try { await couponService.delete(id); toast.success("Deleted"); load(); }
    catch (e: any) { toast.error(e.message); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Coupons</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setForm(emptyForm)}>
              <Plus className="mr-2 h-4 w-4" />Create Coupon
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>New Coupon</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <Input placeholder="Code (e.g. HONEY20) *" value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })} />
              <Input type="number" placeholder="Discount % *" value={form.discount_percent}
                onChange={(e) => setForm({ ...form, discount_percent: e.target.value })} />
              <Input type="number" placeholder="Max uses (leave blank = unlimited)" value={form.max_uses}
                onChange={(e) => setForm({ ...form, max_uses: e.target.value })} />
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Expiry date (optional)</label>
                <Input type="datetime-local" value={form.expires_at}
                  onChange={(e) => setForm({ ...form, expires_at: e.target.value })} />
              </div>
              <Button onClick={addCoupon} className="w-full">Create Coupon</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="p-3 text-left">Code</th>
                <th className="p-3 text-left">Discount</th>
                <th className="p-3 text-left">Uses</th>
                <th className="p-3 text-left">Expires</th>
                <th className="p-3 text-left">Active</th>
                <th className="p-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c.id} className="border-t hover:bg-muted/30">
                  <td className="p-3 font-mono font-bold">{c.code}</td>
                  <td className="p-3">{c.discount_percent}%</td>
                  <td className="p-3">{c.used_count} / {c.max_uses ?? "∞"}</td>
                  <td className="p-3 text-xs">
                    {c.expires_at ? new Date(c.expires_at).toLocaleDateString() : "Never"}
                  </td>
                  <td className="p-3">
                    <Switch checked={c.is_active} onCheckedChange={(v) => toggleActive(c.id, v)} />
                  </td>
                  <td className="p-3">
                    <Button size="sm" variant="ghost" className="text-destructive"
                      onClick={() => deleteCoupon(c.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
              {coupons.length === 0 && (
                <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">No coupons yet</td></tr>
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
