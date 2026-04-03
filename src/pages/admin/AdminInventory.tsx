// ============================================================
// src/pages/admin/AdminInventory.tsx
// ============================================================
import { useEffect, useState } from "react";
import { inventoryService, type InventoryLog } from "@/services/inventoryService";
import type { Product } from "@/models/Product";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";

export default function AdminInventory() {
  const [products, setProducts] = useState<Product[]>([]);
  const [logs, setLogs] = useState<InventoryLog[]>([]);
  const [adjusting, setAdjusting] = useState<Product | null>(null);
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");

  useEffect(() => { load(); }, []);

  const load = async () => {
    try {
      const [p, l] = await Promise.all([
        inventoryService.getStockLevels(),
        inventoryService.getLogs(),
      ]);
      setProducts(p);
      setLogs(l);
    } catch { toast.error("Failed to load inventory"); }
  };

  const adjustStock = async () => {
    const change = Number(amount);
    if (!change || !adjusting) { toast.error("Enter a valid amount"); return; }
    try {
      await inventoryService.adjustStock(adjusting.id, change, reason);
      toast.success("Stock adjusted");
      setAdjusting(null); setAmount(""); setReason("");
      load();
    } catch (e: any) { toast.error(e.message); }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Inventory</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-0">
            <div className="p-4 border-b font-semibold">Stock Levels</div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="p-3 text-left">Product</th>
                    <th className="p-3 text-left">Stock</th>
                    <th className="p-3 text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id} className="border-t hover:bg-muted/30">
                      <td className="p-3">{p.name}</td>
                      <td className="p-3">
                        <Badge variant={p.stock < 10 ? "destructive" : "default"}>{p.stock}</Badge>
                      </td>
                      <td className="p-3 text-center">
                        <Button size="sm" variant="outline" onClick={() => setAdjusting(p)}>
                          Adjust
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr><td colSpan={3} className="p-6 text-center text-muted-foreground">No products</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            <div className="p-4 border-b font-semibold">Recent Changes</div>
            <div className="max-h-96 overflow-y-auto">
              {logs.length === 0 ? (
                <p className="p-4 text-muted-foreground text-sm">No logs yet</p>
              ) : (
                logs.map((l) => (
                  <div key={l.id} className="p-3 border-b text-sm">
                    <p>
                      <strong>{l.product_name}</strong>:{" "}
                      <span className={l.change_amount > 0 ? "text-green-600" : "text-red-600"}>
                        {l.change_amount > 0 ? "+" : ""}{l.change_amount}
                      </span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {l.reason} · {new Date(l.created_at).toLocaleString()}
                    </p>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={!!adjusting} onOpenChange={() => { setAdjusting(null); setAmount(""); setReason(""); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Adjust Stock: {adjusting?.name}</DialogTitle>
          </DialogHeader>
          <p className="text-sm">Current stock: <strong>{adjusting?.stock}</strong></p>
          <Input
            type="number"
            placeholder="Change amount (+ to add, - to reduce)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <Input
            placeholder="Reason (e.g. New shipment, Damaged)"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
          <Button onClick={adjustStock} className="w-full">Apply Adjustment</Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
