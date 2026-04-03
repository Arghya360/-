// ============================================================
// src/pages/admin/AdminProducts.tsx
// ============================================================
import { useEffect, useState } from "react";
import { productService } from "@/services/productService";
import { categoryService } from "@/services/categoryService";
import type { Product, ProductFormData, Category } from "@/models/Product";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Plus, Pencil, Trash2, Search, Upload } from "lucide-react";
import { toast } from "sonner";

const emptyForm: ProductFormData = {
  name: "", name_bn: "", description: "", price: 0, original_price: 0,
  weight: "", category_id: "", stock: 0, discount: 0,
  is_active: true, is_featured: false,
};

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState<ProductFormData>(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  const load = async () => {
    try {
      const [p, c] = await Promise.all([
        productService.getAll(),
        categoryService.getAll(),
      ]);
      setProducts(p);
      setCategories(c);
    } catch {
      toast.error("Failed to load products");
    }
  };

  const handleSave = async () => {
    if (!form.name || !form.price) { toast.error("Name and price are required"); return; }
    setSaving(true);
    try {
      let saved: Product;
      if (editing) {
        saved = await productService.update(editing.id, form);
        toast.success("Product updated");
      } else {
        saved = await productService.create(form);
        toast.success("Product added");
      }
      // Upload image if selected
      if (imageFile) {
        await productService.uploadImage(saved.id, imageFile);
        toast.success("Image uploaded");
      }
      setDialogOpen(false);
      setEditing(null);
      setForm(emptyForm);
      setImageFile(null);
      load();
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    try {
      await productService.delete(id);
      toast.success("Product deleted");
      load();
    } catch (e: any) { toast.error(e.message); }
  };

  const startEdit = (p: Product) => {
    setEditing(p);
    setForm({
      name: p.name, name_bn: p.name_bn, description: p.description,
      price: p.price, original_price: p.original_price, weight: p.weight,
      category_id: p.category_id, stock: p.stock, discount: p.discount,
      is_active: p.is_active, is_featured: p.is_featured,
    });
    setDialogOpen(true);
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Products</h1>
        <Dialog open={dialogOpen} onOpenChange={(o) => { setDialogOpen(o); if (!o) { setEditing(null); setForm(emptyForm); setImageFile(null); } }}>
          <DialogTrigger asChild>
            <Button><Plus className="mr-2 h-4 w-4" />Add Product</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{editing ? "Edit" : "Add"} Product</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <Input placeholder="Product name *" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <Input placeholder="Bengali name (বাংলা নাম)" value={form.name_bn}
                onChange={(e) => setForm({ ...form, name_bn: e.target.value })} />
              <textarea
                className="w-full border rounded-md p-2 text-sm resize-none"
                rows={3}
                placeholder="Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-3">
                <Input type="number" placeholder="Price (৳) *" value={form.price || ""}
                  onChange={(e) => setForm({ ...form, price: +e.target.value })} />
                <Input type="number" placeholder="Original price (৳)" value={form.original_price || ""}
                  onChange={(e) => setForm({ ...form, original_price: +e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input placeholder="Weight (e.g. 500g)" value={form.weight}
                  onChange={(e) => setForm({ ...form, weight: e.target.value })} />
                <Input type="number" placeholder="Stock qty" value={form.stock || ""}
                  onChange={(e) => setForm({ ...form, stock: +e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input type="number" placeholder="Discount %" value={form.discount || ""}
                  onChange={(e) => setForm({ ...form, discount: +e.target.value })} />
                <select
                  className="border rounded-md p-2 text-sm"
                  value={form.category_id}
                  onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                >
                  <option value="">Select category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* Image upload */}
              <div className="border-2 border-dashed rounded-md p-4 text-center">
                <Upload className="mx-auto h-6 w-6 text-muted-foreground mb-2" />
                <label className="cursor-pointer text-sm text-primary hover:underline">
                  {imageFile ? imageFile.name : "Click to upload product image"}
                  <input type="file" accept="image/*" className="hidden"
                    onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
                </label>
              </div>

              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 text-sm">
                  <Switch checked={form.is_active} onCheckedChange={(v) => setForm({ ...form, is_active: v })} />
                  Active
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <Switch checked={form.is_featured} onCheckedChange={(v) => setForm({ ...form, is_featured: v })} />
                  Featured
                </label>
              </div>
              <Button onClick={handleSave} className="w-full" disabled={saving}>
                {saving ? "Saving..." : "Save Product"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search products..." value={search}
          onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left p-3">Name</th>
                  <th className="text-left p-3">Category</th>
                  <th className="text-left p-3">Price</th>
                  <th className="text-left p-3">Stock</th>
                  <th className="text-left p-3">Active</th>
                  <th className="text-left p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-t hover:bg-muted/30">
                    <td className="p-3">
                      <div className="font-medium">{p.name}</div>
                      <div className="text-xs text-muted-foreground">{p.name_bn}</div>
                    </td>
                    <td className="p-3">{p.category?.name || "—"}</td>
                    <td className="p-3">৳{p.price.toLocaleString()}</td>
                    <td className="p-3">
                      <Badge variant={p.stock < 10 ? "destructive" : "default"}>{p.stock}</Badge>
                    </td>
                    <td className="p-3">
                      <Switch checked={p.is_active}
                        onCheckedChange={(v) =>
                          productService.update(p.id, { is_active: v }).then(load)} />
                    </td>
                    <td className="p-3">
                      <div className="flex gap-1">
                        <Button size="sm" variant="ghost" onClick={() => startEdit(p)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-destructive"
                          onClick={() => handleDelete(p.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">No products found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
