// ============================================================
// src/pages/admin/AdminCategories.tsx
// ============================================================
import { useEffect, useState } from "react";
import { categoryService } from "@/services/categoryService";
import type { Category } from "@/models/Product";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [form, setForm] = useState({ name: "", name_bn: "", emoji: "" });

  useEffect(() => { load(); }, []);

  const load = async () => {
    try { setCategories(await categoryService.getAll()); }
    catch { toast.error("Failed to load categories"); }
  };

  const handleSave = async () => {
    if (!form.name) { toast.error("Category name required"); return; }
    try {
      if (editing) {
        await categoryService.update(editing.id, form);
        toast.success("Category updated");
      } else {
        await categoryService.create(form);
        toast.success("Category added");
      }
      setDialogOpen(false); setEditing(null);
      setForm({ name: "", name_bn: "", emoji: "" });
      load();
    } catch (e: any) { toast.error(e.message); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this category?")) return;
    try { await categoryService.delete(id); toast.success("Deleted"); load(); }
    catch (e: any) { toast.error(e.message); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Categories</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { setEditing(null); setForm({ name: "", name_bn: "", emoji: "" }); }}>
              <Plus className="mr-2 h-4 w-4" />Add Category
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>{editing ? "Edit" : "Add"} Category</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <Input placeholder="Category name *" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <Input placeholder="Bengali name (বাংলা)" value={form.name_bn}
                onChange={(e) => setForm({ ...form, name_bn: e.target.value })} />
              <Input placeholder="Emoji (e.g. 🍯)" value={form.emoji}
                onChange={(e) => setForm({ ...form, emoji: e.target.value })} />
              <Button onClick={handleSave} className="w-full">Save Category</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <Card>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left p-3">Emoji</th>
                <th className="text-left p-3">Name</th>
                <th className="text-left p-3">Bengali Name</th>
                <th className="text-left p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.id} className="border-t">
                  <td className="p-3 text-2xl">{c.emoji || "—"}</td>
                  <td className="p-3 font-medium">{c.name}</td>
                  <td className="p-3">{c.name_bn || "—"}</td>
                  <td className="p-3">
                    <div className="flex gap-1">
                      <Button size="sm" variant="ghost"
                        onClick={() => { setEditing(c); setForm({ name: c.name, name_bn: c.name_bn || "", emoji: c.emoji || "" }); setDialogOpen(true); }}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-destructive"
                        onClick={() => handleDelete(c.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
