import { Home, FileText, Calendar, MessageSquare } from "lucide-react";
import { useProperties, useBlogPosts, useEvents, useInquiries } from "@/lib/store";

const Dashboard = () => {
  const properties = useProperties();
  const blogPosts = useBlogPosts();
  const events = useEvents();
  const inquiries = useInquiries();

  const stats = [
    { label: "Total Properties", value: String(properties.length), icon: Home, change: `${properties.filter(p => p.isNew).length} new` },
    { label: "Blog Posts", value: String(blogPosts.length), icon: FileText, change: "Published" },
    { label: "Upcoming Events", value: String(events.length), icon: Calendar, change: "Scheduled" },
    { label: "Inquiries", value: String(inquiries.length), icon: MessageSquare, change: `${inquiries.filter(i => i.status === "New").length} new` },
  ];

  const recentInquiries = inquiries.slice(0, 5);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="p-5 border border-border rounded-lg bg-card">
            <div className="flex items-center justify-between mb-3">
              <stat.icon className="w-4 h-4 text-muted-foreground" />
              <span className="text-[11px] text-muted-foreground">{stat.change}</span>
            </div>
            <div className="text-2xl font-semibold text-foreground">{stat.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="border border-border rounded-lg bg-card">
        <div className="px-5 py-4 border-b border-border">
          <h3 className="text-sm font-semibold text-foreground">Recent Inquiries</h3>
        </div>
        <div className="divide-y divide-border">
          {recentInquiries.map((inquiry) => (
            <div key={inquiry.id} className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="text-sm font-medium text-foreground">{inquiry.name}</p>
                <p className="text-xs text-muted-foreground">{inquiry.property}</p>
              </div>
              <div className="text-right">
                <span className={`inline-block px-2.5 py-1 text-[11px] rounded-full font-medium ${
                  inquiry.status === "New" ? "bg-foreground text-background" :
                  inquiry.status === "Contacted" ? "bg-muted text-foreground" :
                  "bg-muted text-muted-foreground"
                }`}>{inquiry.status}</span>
                <p className="text-[11px] text-muted-foreground mt-1">{inquiry.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
