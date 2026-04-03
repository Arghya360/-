// ============================================================
// src/pages/admin/AdminReviews.tsx
// ============================================================
import { useEffect, useState } from "react";
import { reviewService, type Review } from "@/services/reviewService";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Star, CheckCircle, EyeOff } from "lucide-react";
import { toast } from "sonner";

export default function AdminReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => { load(); }, []);

  const load = async () => {
    try { setReviews(await reviewService.getAll()); }
    catch { toast.error("Failed to load reviews"); }
  };

  const toggleApproval = async (id: string, approved: boolean) => {
    try {
      await reviewService.setApproved(id, approved);
      toast.success(approved ? "Review approved" : "Review hidden");
      load();
    } catch (e: any) { toast.error(e.message); }
  };

  const addReply = async (id: string, reply: string, original: string) => {
    if (reply === original) return; // no change
    try { await reviewService.addReply(id, reply); toast.success("Reply saved"); load(); }
    catch (e: any) { toast.error(e.message); }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Reviews</h1>
      <div className="grid gap-4">
        {reviews.map((r) => (
          <Card key={r.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="font-medium">{r.product_name || "Unknown Product"}</p>
                  <div className="flex items-center gap-1 my-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < r.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`} />
                    ))}
                    <span className="text-xs text-muted-foreground ml-1">{r.rating}/5</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{r.comment}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(r.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <Badge variant={r.is_approved ? "default" : "secondary"}>
                    {r.is_approved ? "Approved" : "Pending"}
                  </Badge>
                  <Button size="sm" variant="ghost" onClick={() => toggleApproval(r.id, !r.is_approved)}>
                    {r.is_approved
                      ? <EyeOff className="h-4 w-4 text-muted-foreground" />
                      : <CheckCircle className="h-4 w-4 text-green-600" />}
                  </Button>
                </div>
              </div>

              {r.admin_reply && (
                <div className="mt-3 p-2 bg-muted/50 rounded text-sm">
                  <strong>Admin Reply:</strong> {r.admin_reply}
                </div>
              )}
              <div className="mt-2">
                <Input
                  placeholder="Write admin reply..."
                  defaultValue={r.admin_reply || ""}
                  onBlur={(e) => addReply(r.id, e.target.value, r.admin_reply || "")}
                />
              </div>
            </CardContent>
          </Card>
        ))}
        {reviews.length === 0 && (
          <p className="text-center text-muted-foreground py-8">No reviews yet</p>
        )}
      </div>
    </div>
  );
}
