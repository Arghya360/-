// ============================================================
// src/pages/admin/AdminSiteSettings.tsx
// ============================================================
import { useEffect, useState } from "react";
import { settingsService } from "@/services/settingsService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const SETTING_FIELDS = [
  { key: "site_name", label: "Site Name", default: "মধু প্রাঙ্গণ" },
  { key: "site_tagline", label: "Tagline", default: "Pure Sundarbans Honey" },
  { key: "contact_email", label: "Contact Email", default: "" },
  { key: "contact_phone", label: "Contact Phone", default: "" },
  { key: "address", label: "Address", default: "" },
  { key: "facebook_url", label: "Facebook URL", default: "" },
  { key: "instagram_url", label: "Instagram URL", default: "" },
  { key: "youtube_url", label: "YouTube URL", default: "" },
  { key: "seo_title", label: "SEO Title", default: "" },
  { key: "seo_description", label: "SEO Description", default: "" },
  { key: "deal_of_day_product", label: "Deal of the Day (Product ID)", default: "" },
];

export default function AdminSiteSettings() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  const load = async () => {
    try {
      const data = await settingsService.getAll();
      const map: Record<string, string> = {};
      data.forEach((s) => { map[s.key] = s.value; });
      // Fill defaults for missing keys
      SETTING_FIELDS.forEach((f) => { if (!map[f.key]) map[f.key] = f.default; });
      setSettings(map);
    } catch {
      // Use defaults if API fails
      const map: Record<string, string> = {};
      SETTING_FIELDS.forEach((f) => { map[f.key] = f.default; });
      setSettings(map);
    } finally { setLoading(false); }
  };

  const save = async () => {
    setSaving(true);
    try {
      await settingsService.saveAll(settings);
      toast.success("Settings saved!");
    } catch (e: any) { toast.error(e.message); }
    finally { setSaving(false); }
  };

  if (loading) {
    return (
      <div className="flex justify-center p-20">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Site Settings</h1>
      <Card>
        <CardHeader><CardTitle>General Configuration</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {SETTING_FIELDS.map((f) => (
            <div key={f.key}>
              <label className="text-sm font-medium block mb-1">{f.label}</label>
              <Input
                value={settings[f.key] || ""}
                onChange={(e) => setSettings({ ...settings, [f.key]: e.target.value })}
                placeholder={f.default || f.label}
              />
            </div>
          ))}
          <Button onClick={save} disabled={saving} className="w-full sm:w-auto">
            {saving ? "Saving..." : "Save Settings"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
