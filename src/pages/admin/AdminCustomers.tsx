// ============================================================
// src/pages/admin/AdminCustomers.tsx
// ============================================================
import { useEffect, useState } from "react";
import { userService } from "@/services/userService";
import type { User } from "@/models/User";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Ban, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export default function AdminCustomers() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => { load(); }, []);

  const load = async () => {
    try { setUsers(await userService.getAll()); }
    catch { toast.error("Failed to load customers"); }
  };

  const toggleBlock = async (id: string, blocked: boolean) => {
    try {
      await userService.setBlocked(id, blocked);
      toast.success(blocked ? "User blocked" : "User unblocked");
      load();
    } catch (e: any) { toast.error(e.message); }
  };

  const filtered = users.filter((u) =>
    (u.name || "").toLowerCase().includes(search.toLowerCase()) ||
    (u.email || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Customers</h1>
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search by name or email..." value={search}
          onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>
      <Card>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Phone</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Joined</th>
                <th className="p-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-t hover:bg-muted/30">
                  <td className="p-3 font-medium">{u.name || "—"}</td>
                  <td className="p-3 text-xs">{u.email}</td>
                  <td className="p-3">{u.phone || "—"}</td>
                  <td className="p-3">
                    <Badge variant={u.is_blocked ? "destructive" : "default"}>
                      {u.is_blocked ? "Blocked" : "Active"}
                    </Badge>
                  </td>
                  <td className="p-3 text-xs">
                    {u.created_at ? new Date(u.created_at).toLocaleDateString() : "—"}
                  </td>
                  <td className="p-3">
                    <Button size="sm" variant="ghost"
                      onClick={() => toggleBlock(u.id, !u.is_blocked)}>
                      {u.is_blocked
                        ? <CheckCircle className="h-4 w-4 text-green-600" />
                        : <Ban className="h-4 w-4 text-red-600" />}
                    </Button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">No customers found</td></tr>
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
