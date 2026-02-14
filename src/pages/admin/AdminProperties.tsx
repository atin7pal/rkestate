import { useState } from "react";
import { Plus, Search, Edit, Trash2, Eye, X } from "lucide-react";
import { useProperties, addProperty, updateProperty, deleteProperty } from "@/lib/store";
import { Link } from "react-router-dom";
import type { Property } from "@/lib/data";

type FormData = Omit<Property, "id" | "image" | "images">;

const emptyForm: FormData = {
  title: "", location: "", city: "", price: 0, priceLabel: "", type: "buy", category: "residential",
  bhk: "", sqft: 0, bedrooms: 0, bathrooms: 0, amenities: [], description: "",
  builder: "", possession: "", featured: false, isNew: false,
};

const AdminProperties = () => {
  const properties = useProperties();
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [amenityInput, setAmenityInput] = useState("");

  const filtered = properties.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.city.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setForm(emptyForm); setEditingId(null); setShowForm(true); };
  const openEdit = (p: Property) => {
    setForm({ ...p }); setEditingId(p.id); setShowForm(true);
  };
  const close = () => { setShowForm(false); setEditingId(null); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateProperty(editingId, form);
    } else {
      addProperty({ ...form, image: "", images: [] });
    }
    close();
  };

  const addAmenity = () => {
    if (amenityInput.trim()) {
      setForm({ ...form, amenities: [...form.amenities, amenityInput.trim()] });
      setAmenityInput("");
    }
  };

  const removeAmenity = (i: number) => {
    setForm({ ...form, amenities: form.amenities.filter((_, idx) => idx !== i) });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-foreground">Properties</h1>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors">
          <Plus className="w-4 h-4" /> Add Property
        </button>
      </div>

      {showForm && (
        <div className="mb-6 border border-border rounded-lg bg-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-foreground">{editingId ? "Edit Property" : "Add Property"}</h3>
            <button onClick={close} className="p-1.5 hover:bg-muted rounded-md text-muted-foreground"><X className="w-4 h-4" /></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Title *</label>
                <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Location *</label>
                <input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">City *</label>
                <input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Price (₹) *</label>
                <input required type="number" value={form.price || ""} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Price Label *</label>
                <input required value={form.priceLabel} onChange={(e) => setForm({ ...form, priceLabel: e.target.value })} placeholder="e.g. ₹1.5 Cr" className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Type *</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Property["type"] })} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30">
                  <option value="buy">Buy</option>
                  <option value="rent">Rent</option>
                  <option value="sell">Sell</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Category *</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as Property["category"] })} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30">
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="luxury">Luxury</option>
                  <option value="plots">Plots</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">BHK</label>
                <input value={form.bhk} onChange={(e) => setForm({ ...form, bhk: e.target.value })} placeholder="e.g. 3 BHK" className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Sq.ft</label>
                <input type="number" value={form.sqft || ""} onChange={(e) => setForm({ ...form, sqft: Number(e.target.value) })} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Bedrooms</label>
                <input type="number" value={form.bedrooms || ""} onChange={(e) => setForm({ ...form, bedrooms: Number(e.target.value) })} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Bathrooms</label>
                <input type="number" value={form.bathrooms || ""} onChange={(e) => setForm({ ...form, bathrooms: Number(e.target.value) })} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Builder</label>
                <input value={form.builder} onChange={(e) => setForm({ ...form, builder: e.target.value })} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Possession</label>
                <input value={form.possession} onChange={(e) => setForm({ ...form, possession: e.target.value })} placeholder="e.g. Ready to Move" className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
              <div className="flex items-center gap-6 pt-6">
                <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
                  <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="rounded" /> Featured
                </label>
                <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
                  <input type="checkbox" checked={form.isNew} onChange={(e) => setForm({ ...form, isNew: e.target.checked })} className="rounded" /> New
                </label>
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-foreground mb-1.5 block">Description</label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30 resize-none" />
            </div>
            <div>
              <label className="text-xs font-medium text-foreground mb-1.5 block">Amenities</label>
              <div className="flex gap-2 mb-2 flex-wrap">
                {form.amenities.map((a, i) => (
                  <span key={i} className="px-2.5 py-1 bg-muted rounded-full text-xs text-foreground flex items-center gap-1">
                    {a} <button type="button" onClick={() => removeAmenity(i)} className="text-muted-foreground hover:text-foreground"><X className="w-3 h-3" /></button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input value={amenityInput} onChange={(e) => setAmenityInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addAmenity())} placeholder="Add amenity..." className="flex-1 px-3 py-2 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
                <button type="button" onClick={addAmenity} className="px-3 py-2 bg-muted text-foreground text-xs font-medium rounded-lg">Add</button>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="px-5 py-2.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors">
                {editingId ? "Update Property" : "Add Property"}
              </button>
              <button type="button" onClick={close} className="px-5 py-2.5 border border-border text-sm font-medium rounded-lg text-foreground hover:bg-muted transition-colors">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="flex items-center gap-3 px-4 py-3 bg-card rounded-lg border border-border mb-6">
        <Search className="w-4 h-4 text-muted-foreground" />
        <input type="text" placeholder="Search properties..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full bg-transparent text-sm focus:outline-none text-foreground placeholder:text-muted-foreground" />
      </div>

      <div className="border border-border rounded-lg bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Property</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Type</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Category</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Price</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-5 py-4">
                    <div>
                      <p className="font-medium text-foreground">{p.title}</p>
                      <p className="text-xs text-muted-foreground">{p.location}, {p.city}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4 capitalize text-muted-foreground">{p.type}</td>
                  <td className="px-5 py-4 capitalize text-muted-foreground">{p.category}</td>
                  <td className="px-5 py-4 font-medium text-foreground">{p.priceLabel}</td>
                  <td className="px-5 py-4">
                    <span className={`px-2.5 py-1 text-[11px] rounded-full font-medium ${p.featured ? "bg-foreground text-background" : "bg-muted text-muted-foreground"}`}>
                      {p.featured ? "Featured" : "Standard"}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/property/${p.id}`} className="p-2 hover:bg-muted rounded-md text-muted-foreground hover:text-foreground transition-colors"><Eye className="w-3.5 h-3.5" /></Link>
                      <button onClick={() => openEdit(p)} className="p-2 hover:bg-muted rounded-md text-muted-foreground hover:text-foreground transition-colors"><Edit className="w-3.5 h-3.5" /></button>
                      <button onClick={() => deleteProperty(p.id)} className="p-2 hover:bg-muted rounded-md text-muted-foreground hover:text-destructive transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminProperties;
