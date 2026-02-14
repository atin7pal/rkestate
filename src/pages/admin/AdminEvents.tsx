import { useState } from "react";
import { Plus, Edit, Trash2, Calendar, X } from "lucide-react";
import { useEvents, addEvent, updateEvent, deleteEvent } from "@/lib/store";
import type { Event } from "@/lib/data";

const typeLabels: Record<string, string> = { "open-house": "Open House", webinar: "Webinar", exhibition: "Exhibition", seminar: "Seminar" };
type FormData = Omit<Event, "id">;
const emptyForm: FormData = { title: "", description: "", date: "", time: "", location: "", type: "webinar", image: "" };

const AdminEvents = () => {
  const events = useEvents();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);

  const openAdd = () => { setForm(emptyForm); setEditingId(null); setShowForm(true); };
  const openEdit = (e: Event) => { setForm({ ...e }); setEditingId(e.id); setShowForm(true); };
  const close = () => { setShowForm(false); setEditingId(null); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) updateEvent(editingId, form);
    else addEvent(form);
    close();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-foreground">Events</h1>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors">
          <Plus className="w-4 h-4" /> New Event
        </button>
      </div>

      {showForm && (
        <div className="mb-6 border border-border rounded-lg bg-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-foreground">{editingId ? "Edit Event" : "New Event"}</h3>
            <button onClick={close} className="p-1.5 hover:bg-muted rounded-md text-muted-foreground"><X className="w-4 h-4" /></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-medium text-foreground mb-1.5 block">Title *</label>
              <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
            </div>
            <div>
              <label className="text-xs font-medium text-foreground mb-1.5 block">Description *</label>
              <textarea required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30 resize-none" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Type *</label>
                <select required value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Event["type"] })} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30">
                  <option value="open-house">Open House</option>
                  <option value="webinar">Webinar</option>
                  <option value="exhibition">Exhibition</option>
                  <option value="seminar">Seminar</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Date *</label>
                <input required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} placeholder="e.g. Mar 15, 2026" className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Time *</label>
                <input required value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} placeholder="e.g. 10:00 AM - 6:00 PM" className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Location *</label>
                <input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="px-5 py-2.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors">
                {editingId ? "Update Event" : "Create Event"}
              </button>
              <button type="button" onClick={close} className="px-5 py-2.5 border border-border text-sm font-medium rounded-lg text-foreground hover:bg-muted transition-colors">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="border border-border rounded-lg bg-card overflow-hidden">
        <div className="divide-y divide-border">
          {events.map((event) => (
            <div key={event.id} className="flex items-center justify-between px-5 py-4 hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4 text-foreground" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{event.title}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                    <span className="px-2 py-0.5 bg-muted rounded-full">{typeLabels[event.type]}</span>
                    <span>{event.date}</span>
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 ml-4">
                <button onClick={() => openEdit(event)} className="p-2 hover:bg-muted rounded-md text-muted-foreground hover:text-foreground transition-colors"><Edit className="w-3.5 h-3.5" /></button>
                <button onClick={() => deleteEvent(event.id)} className="p-2 hover:bg-muted rounded-md text-muted-foreground hover:text-destructive transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminEvents;
