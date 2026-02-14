import { useState } from "react";
import { Plus, Edit, Trash2, X } from "lucide-react";
import { useBlogPosts, addBlogPost, updateBlogPost, deleteBlogPost } from "@/lib/store";
import type { BlogPost } from "@/lib/data";

type FormData = Omit<BlogPost, "id">;
const emptyForm: FormData = { title: "", excerpt: "", category: "", author: "", date: "", readTime: "", image: "" };

const AdminBlogs = () => {
  const blogPosts = useBlogPosts();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);

  const openAdd = () => { setForm({ ...emptyForm, date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) }); setEditingId(null); setShowForm(true); };
  const openEdit = (p: BlogPost) => { setForm({ ...p }); setEditingId(p.id); setShowForm(true); };
  const close = () => { setShowForm(false); setEditingId(null); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) updateBlogPost(editingId, form);
    else addBlogPost(form);
    close();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-foreground">Blogs</h1>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors">
          <Plus className="w-4 h-4" /> New Post
        </button>
      </div>

      {showForm && (
        <div className="mb-6 border border-border rounded-lg bg-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-foreground">{editingId ? "Edit Post" : "New Post"}</h3>
            <button onClick={close} className="p-1.5 hover:bg-muted rounded-md text-muted-foreground"><X className="w-4 h-4" /></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-medium text-foreground mb-1.5 block">Title *</label>
              <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
            </div>
            <div>
              <label className="text-xs font-medium text-foreground mb-1.5 block">Excerpt *</label>
              <textarea required value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} rows={3} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30 resize-none" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Category *</label>
                <select required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30">
                  <option value="">Select...</option>
                  <option value="Market Insights">Market Insights</option>
                  <option value="Guides">Guides</option>
                  <option value="Tips">Tips</option>
                  <option value="Legal">Legal</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Author *</label>
                <input required value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
              <div>
                <label className="text-xs font-medium text-foreground mb-1.5 block">Read Time</label>
                <input value={form.readTime} onChange={(e) => setForm({ ...form, readTime: e.target.value })} placeholder="e.g. 5 min read" className="w-full px-3 py-2.5 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30" />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="px-5 py-2.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors">
                {editingId ? "Update Post" : "Publish Post"}
              </button>
              <button type="button" onClick={close} className="px-5 py-2.5 border border-border text-sm font-medium rounded-lg text-foreground hover:bg-muted transition-colors">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="border border-border rounded-lg bg-card overflow-hidden">
        <div className="divide-y divide-border">
          {blogPosts.map((post) => (
            <div key={post.id} className="flex items-center justify-between px-5 py-4 hover:bg-muted/50 transition-colors">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{post.title}</p>
                <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                  <span className="px-2 py-0.5 bg-muted rounded-full">{post.category}</span>
                  <span>{post.author}</span>
                  <span>{post.date}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 ml-4">
                <button onClick={() => openEdit(post)} className="p-2 hover:bg-muted rounded-md text-muted-foreground hover:text-foreground transition-colors"><Edit className="w-3.5 h-3.5" /></button>
                <button onClick={() => deleteBlogPost(post.id)} className="p-2 hover:bg-muted rounded-md text-muted-foreground hover:text-destructive transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminBlogs;
