// ============================================================
// src/pages/admin/AdminPayments.tsx
// ============================================================
import { useEffect, useState } from "react";
import { paymentService, type Payment, type PaymentStatus } from "@/services/paymentService";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function AdminPayments() {
  const [payments, setPayments] = useState<Payment[]>([]);

  useEffect(() => { load(); }, []);

  const load = async () => {
    try { setPayments(await paymentService.getAll()); }
    catch { toast.error("Failed to load payments"); }
  };

  const updateStatus = async (id: string, status: PaymentStatus) => {
    try { await paymentService.updateStatus(id, status); toast.success("Payment updated"); load(); }
    catch (e: any) { toast.error(e.message); }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Payments</h1>
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="p-3 text-left">ID</th>
                  <th className="p-3 text-left">Amount</th>
                  <th className="p-3 text-left">Method</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Transaction</th>
                  <th className="p-3 text-left">Date</th>
                  <th className="p-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p.id} className="border-t hover:bg-muted/30">
                    <td className="p-3 font-mono text-xs">#{p.id.slice(0, 8)}</td>
                    <td className="p-3 font-semibold">৳{Number(p.amount).toLocaleString()}</td>
                    <td className="p-3">{p.method || "—"}</td>
                    <td className="p-3">
                      <Badge variant={p.status === "completed" ? "default" : "secondary"}>{p.status}</Badge>
                    </td>
                    <td className="p-3 text-xs font-mono">{p.transaction_id || "—"}</td>
                    <td className="p-3 text-xs">{new Date(p.created_at).toLocaleDateString()}</td>
                    <td className="p-3">
                      <select
                        className="text-xs border rounded p-1"
                        value={p.status}
                        onChange={(e) => updateStatus(p.id, e.target.value as PaymentStatus)}
                      >
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                        <option value="failed">Failed</option>
                        <option value="refunded">Refunded</option>
                      </select>
                    </td>
                  </tr>
                ))}
                {payments.length === 0 && (
                  <tr><td colSpan={7} className="p-8 text-center text-muted-foreground">No payments found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
