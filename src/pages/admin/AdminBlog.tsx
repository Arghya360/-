// ============================================================
// src/pages/admin/AdminBlog.tsx
// ============================================================
import { useEffect, useState } from "react";
import { blogService, type BlogPost, type BlogFormData } from "@/services/blogService";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

const emptyForm: BlogFormData = { title: "", content: "", image_url: "", is_published: false };

export default function AdminBlog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [form, setForm] = useState<BlogFormData>(emptyForm);

  useEffect(() => { load(); }, []);

  const load = async () => {
    try { setPosts(await blogService.getAll()); }
    catch { toast.error("Failed to load posts"); }
  };

  const handleSave = async () => {
    if (!form.title) { toast.error("Title required"); return; }
    try {
      if (editing) {
        await blogService.update(editing.id, form);
        toast.success("Post updated");
      } else {
        await blogService.create(form);
        toast.success("Post created");
      }
      setDialogOpen(false); setEditing(null); setForm(emptyForm); load();
    } catch (e: any) { toast.error(e.message); }
  };

  const startEdit = (p: BlogPost) => {
    setEditing(p);
    setForm({ title: p.title, content: p.content, image_url: p.image_url || "", is_published: p.is_published });
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this post?")) return;
    try { await blogService.delete(id); toast.success("Deleted"); load(); }
    catch (e: any) { toast.error(e.message); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Blog</h1>
        <Dialog open={dialogOpen} onOpenChange={(o) => { setDialogOpen(o); if (!o) { setEditing(null); setForm(emptyForm); } }}>
          <DialogTrigger asChild>
            <Button onClick={() => { setEditing(null); setForm(emptyForm); }}>
              <Plus className="mr-2 h-4 w-4" />New Post
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{editing ? "Edit" : "New"} Post</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <Input placeholder="Title *" value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })} />
              <textarea
                className="w-full border rounded-md p-2 text-sm resize-none"
                rows={10}
                placeholder="Write your content here..."
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
              />
              <Input placeholder="Cover image URL" value={form.image_url}
                onChange={(e) => setForm({ ...form, image_url: e.target.value })} />
              <label className="flex items-center gap-2 text-sm">
                <Switch checked={form.is_published}
                  onCheckedChange={(v) => setForm({ ...form, is_published: v })} />
                Published
              </label>
              <Button onClick={handleSave} className="w-full">Save Post</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {posts.map((p) => (
          <Card key={p.id}>
            <CardContent className="p-4 flex justify-between items-center">
              <div>
                <p className="font-semibold">{p.title}</p>
                <p className="text-xs text-muted-foreground">{new Date(p.created_at).toLocaleDateString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={p.is_published ? "default" : "secondary"}>
                  {p.is_published ? "Published" : "Draft"}
                </Badge>
                <Button size="sm" variant="ghost" onClick={() => startEdit(p)}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="ghost" className="text-destructive" onClick={() => handleDelete(p.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {posts.length === 0 && (
          <p className="text-center text-muted-foreground py-8">No blog posts yet</p>
        )}
      </div>
    </div>
  );
}
