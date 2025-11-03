import { Outlet, NavLink } from "react-router-dom";
import { Bot, LayoutDashboard, Workflow, BarChart3, Settings, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Workflows", href: "/workflows", icon: Workflow },
  { name: "AI Agents", href: "/agents", icon: Bot },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
];

const Sidebar = () => (
  <div className="flex h-full flex-col bg-card border-r border-border animate-slide-in">
    <div className="flex h-16 items-center gap-2 border-b border-border px-6">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent shadow-lg hover:scale-110 smooth-transition cursor-pointer">
        <Bot className="h-6 w-6 text-primary-foreground" />
      </div>
      <div>
        <h1 className="text-lg font-bold text-foreground">AI Automation</h1>
        <p className="text-xs text-muted-foreground">Task Platform</p>
      </div>
    </div>
    
    <nav className="flex-1 space-y-1 p-4">
      {navigation.map((item) => (
        <NavLink
          key={item.name}
          to={item.href}
          end
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium smooth-transition ${
              isActive
                ? "bg-primary text-primary-foreground shadow-lg scale-105"
                : "text-muted-foreground hover:bg-muted hover:text-foreground hover:scale-105"
            }`
          }
        >
          <item.icon className="h-5 w-5" />
          {item.name}
        </NavLink>
      ))}
    </nav>
  </div>
);

export const Layout = () => {
  return (
    <div className="flex h-screen w-full bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 lg:block">
        <Sidebar />
      </aside>

      {/* Mobile Sidebar */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden fixed top-4 left-4 z-50">
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64 p-0">
          <Sidebar />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};
