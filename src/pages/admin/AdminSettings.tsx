import { useState } from "react";
import { useSettings, updateSettings } from "@/lib/store";
import { Check } from "lucide-react";

const AdminSettings = () => {
  const settings = useSettings();
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateSettings(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground mb-6">Settings</h1>

      <div className="max-w-2xl space-y-6">
        <div className="p-6 border border-border rounded-lg bg-card">
          <h3 className="text-sm font-semibold text-foreground mb-4">SEO Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-foreground mb-2 block">Site Title</label>
              <input type="text" value={form.siteTitle} onChange={(e) => setForm({ ...form, siteTitle: e.target.value })} className="w-full px-4 py-3 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30 transition-colors" />
            </div>
            <div>
              <label className="text-xs font-medium text-foreground mb-2 block">Meta Description</label>
              <textarea value={form.metaDescription} onChange={(e) => setForm({ ...form, metaDescription: e.target.value })} rows={3} className="w-full px-4 py-3 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30 transition-colors resize-none" />
            </div>
          </div>
        </div>

        <div className="p-6 border border-border rounded-lg bg-card">
          <h3 className="text-sm font-semibold text-foreground mb-4">Contact Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-foreground mb-2 block">Phone</label>
              <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30 transition-colors" />
            </div>
            <div>
              <label className="text-xs font-medium text-foreground mb-2 block">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30 transition-colors" />
            </div>
          </div>
        </div>

        <div className="p-6 border border-border rounded-lg bg-card">
          <h3 className="text-sm font-semibold text-foreground mb-4">Social Links</h3>
          <div className="space-y-4">
            {(["instagram", "linkedin", "twitter"] as const).map((s) => (
              <div key={s}>
                <label className="text-xs font-medium text-foreground mb-2 block capitalize">{s}</label>
                <input type="url" value={form[s]} onChange={(e) => setForm({ ...form, [s]: e.target.value })} placeholder={`https://${s}.com/rkestate`} className="w-full px-4 py-3 bg-background rounded-lg border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors" />
              </div>
            ))}
          </div>
        </div>

        <button onClick={handleSave} className="flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors">
          {saved ? <><Check className="w-4 h-4" /> Saved!</> : "Save Changes"}
        </button>
      </div>
    </div>
  );
};

export default AdminSettings;
