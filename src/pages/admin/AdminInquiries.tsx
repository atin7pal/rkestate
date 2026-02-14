import { useState } from "react";
import { Download, Trash2 } from "lucide-react";
import { useInquiries, updateInquiryStatus, deleteInquiry } from "@/lib/store";

const AdminInquiries = () => {
  const inquiries = useInquiries();
  const [filter, setFilter] = useState<"all" | "New" | "Contacted" | "Closed">("all");

  const filtered = filter === "all" ? inquiries : inquiries.filter((i) => i.status === filter);

  const exportCSV = () => {
    const headers = "Name,Email,Phone,Property,Date,Status,Message\n";
    const rows = inquiries.map((i) => `"${i.name}","${i.email}","${i.phone}","${i.property}","${i.date}","${i.status}","${i.message}"`).join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "inquiries.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-foreground">Inquiries</h1>
        <button onClick={exportCSV} className="flex items-center gap-2 px-4 py-2.5 border border-border text-sm font-medium rounded-lg text-foreground hover:bg-muted transition-colors">
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      <div className="flex gap-2 mb-6">
        {(["all", "New", "Contacted", "Closed"] as const).map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${filter === s ? "bg-foreground text-background" : "bg-muted text-muted-foreground hover:text-foreground"}`}>
            {s === "all" ? "All" : s}
          </button>
        ))}
      </div>

      <div className="border border-border rounded-lg bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Name</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Contact</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Property</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Date</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((inq) => (
                <tr key={inq.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-5 py-4">
                    <p className="font-medium text-foreground">{inq.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{inq.message}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-muted-foreground">{inq.email}</p>
                    <p className="text-xs text-muted-foreground">{inq.phone}</p>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">{inq.property}</td>
                  <td className="px-5 py-4 text-muted-foreground">{inq.date}</td>
                  <td className="px-5 py-4">
                    <select
                      value={inq.status}
                      onChange={(e) => updateInquiryStatus(inq.id, e.target.value as "New" | "Contacted" | "Closed")}
                      className={`px-2.5 py-1 text-[11px] rounded-full font-medium border-none cursor-pointer focus:outline-none ${
                        inq.status === "New" ? "bg-foreground text-background" :
                        inq.status === "Contacted" ? "bg-muted text-foreground" :
                        "bg-muted text-muted-foreground"
                      }`}
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button onClick={() => deleteInquiry(inq.id)} className="p-2 hover:bg-muted rounded-md text-muted-foreground hover:text-destructive transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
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

export default AdminInquiries;
