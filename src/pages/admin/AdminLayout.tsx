import { useState } from "react";
import { Link, useLocation, Outlet, Navigate } from "react-router-dom";
import { useIsLoggedIn, logout } from "@/lib/store";
import {
  LayoutDashboard, Home, FileText, Calendar, MessageSquare, Users, Settings, Menu, X, LogOut, ChevronRight
} from "lucide-react";

const navItems = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { label: "Properties", path: "/admin/properties", icon: Home },
  { label: "Blogs", path: "/admin/blogs", icon: FileText },
  { label: "Events", path: "/admin/events", icon: Calendar },
  { label: "Inquiries", path: "/admin/inquiries", icon: MessageSquare },
  { label: "Testimonials", path: "/admin/testimonials", icon: Users },
  { label: "Settings", path: "/admin/settings", icon: Settings },
];

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const isLoggedIn = useIsLoggedIn();

  if (!isLoggedIn) return <Navigate to="/admin/login" replace />;

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen bg-card border-r border-border z-40 transition-all duration-300 flex flex-col ${
          sidebarOpen ? "w-60" : "w-0 lg:w-16"
        } overflow-hidden`}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-border shrink-0">
          {sidebarOpen && (
            <Link to="/admin" className="text-sm font-semibold text-foreground">
              RK Estate Admin
            </Link>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1.5 hover:bg-muted rounded-md text-foreground">
            {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <item.icon className="w-4 h-4 shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border shrink-0 space-y-1">
          <button
            onClick={() => logout()}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors w-full"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-background/90 backdrop-blur-xl border-b border-border flex items-center px-6 gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-1.5 hover:bg-muted rounded-md text-foreground"
          >
            <Menu className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <span>Admin</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-foreground capitalize">
              {location.pathname.split("/").pop() || "dashboard"}
            </span>
          </div>
        </header>
        <main className="p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
