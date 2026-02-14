import { useState } from "react";
import { Plus, Edit, Trash2, Star, X } from "lucide-react";
import { useTestimonials, addTestimonial, updateTestimonial, deleteTestimonial } from "@/lib/store";
import type { Testimonial } from "@/lib/data";

type FormData = Omit<Testimonial, "id">;
const emptyForm: FormData = { name: "", role: "", content: "", rating: 5, avatar: "" };

const AdminTestimonials = () => {
  const testimonials = useTestimonials();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);

  const openAdd = () => { setForm(emptyForm); setEditingId(null); setShowForm(true); };
  const openEdit = (t: Testimonial) => { setForm({ ...t }); setEditingId(t.id); setShowForm(true); };
  const close = () => { setShowForm(false); setEditingId(null); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const avatar = form.name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
    if (editingId) updateTestimonial(editingId, { ...form, avatar });
    else addTestimonial({ ...form, avatar });
    close();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-foreground">Testimonials</h1>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors">
          <Plus className="w-4 h-4" /> Add Testimonial
        </button>
      </div>

      {showForm && (
        <div className="mb-6 border border-border rounded-lg bg-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-foreground">{editingId ? "Edit Testimonial" : "Add Testimonial"}</h3>
            <button onClick={close} className="p-1.5 hover:bg-muted rounded-md text-muted-foreground"><X className="w-4 h-4" /></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Name *</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Role *</label>
                <input required value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="e.g. Business Owner" className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-foreground mb-1.5 block">Testimonial *</label>
              <textarea required value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={3} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30 resize-none" />
            </div>
            <div>
              <label className="text-xs font-medium text-foreground mb-1.5 block">Rating</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((r) => (
                  <button key={r} type="button" onClick={() => setForm({ ...form, rating: r })} className="p-1">
                    <Star className={`w-5 h-5 ${r <= form.rating ? "fill-foreground text-foreground" : "text-muted-foreground"}`} />
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="px-5 py-2.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors">
                {editingId ? "Update" : "Add Testimonial"}
              </button>
              <button type="button" onClick={close} className="px-5 py-2.5 border border-border text-sm font-medium rounded-lg text-foreground hover:bg-muted transition-colors">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {testimonials.map((t) => (
          <div key={t.id} className="p-5 border border-border rounded-lg bg-card">
            <div className="flex items-center justify-between mb-3">
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-3 h-3 fill-foreground text-foreground" />
                ))}
              </div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(t)} className="p-1.5 hover:bg-muted rounded-md text-muted-foreground hover:text-foreground transition-colors"><Edit className="w-3 h-3" /></button>
                <button onClick={() => deleteTestimonial(t.id)} className="p-1.5 hover:bg-muted rounded-md text-muted-foreground hover:text-destructive transition-colors"><Trash2 className="w-3 h-3" /></button>
              </div>
            </div>
            <p className="text-sm text-muted-foreground line-clamp-3 mb-3">"{t.content}"</p>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center">
                <span className="text-[10px] font-medium text-foreground">{t.avatar}</span>
              </div>
              <div>
                <p className="text-xs font-medium text-foreground">{t.name}</p>
                <p className="text-[11px] text-muted-foreground">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminTestimonials;
