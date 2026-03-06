import { LayoutDashboard, Network, AlertTriangle, Users, Settings } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";

const navItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Network Topology", url: "/topology", icon: Network },
  { title: "Alerts & Anomalies", url: "/alerts", icon: AlertTriangle },
  { title: "Community Analysis", url: "/communities", icon: Users },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const location = useLocation();

  return (
    <Sidebar collapsible="icon" className="border-r border-border">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2 group-data-[state=collapsed]:gap-0 group-data-[state=collapsed]:justify-center">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center transition-colors group-data-[state=collapsed]:bg-transparent">
            <Network className="h-4 w-4 text-primary-foreground transition-colors group-data-[state=collapsed]:text-primary" />
          </div>
          <div className="flex flex-col transition-all duration-300 opacity-100 group-data-[state=collapsed]:opacity-0 group-data-[state=collapsed]:w-0 group-data-[state=collapsed]:-translate-x-4">
            <h2 className="text-sm font-bold text-foreground tracking-tight whitespace-nowrap">NetGuard</h2>
            <p className="text-[10px] text-muted-foreground font-mono whitespace-nowrap">IDS Console v2.4</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] uppercase tracking-widest text-muted-foreground transition-all duration-300 opacity-100 group-data-[state=collapsed]:opacity-0 group-data-[state=collapsed]:w-0">
            Monitoring
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/"}
                      className="hover:bg-accent/50 transition-colors"
                      activeClassName="bg-primary/10 text-primary font-medium"
                    >
                      <item.icon className="h-4 w-4 mr-2" />
                      <span className="text-sm whitespace-nowrap transition-all duration-300 opacity-100 group-data-[state=collapsed]:opacity-0 group-data-[state=collapsed]:w-0 group-data-[state=collapsed]:-translate-x-4">{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
