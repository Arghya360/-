import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useEffect } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { NavLink } from "@/components/NavLink";
import {
  LayoutDashboard, Package, FolderTree, ShoppingCart, Truck,
  CreditCard, Ticket, Users, FileText, Star, Settings,
  BarChart3, Warehouse, Bell, LogOut
} from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const menuItems = [
  { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
  { title: "Products", url: "/admin/products", icon: Package },
  { title: "Categories", url: "/admin/categories", icon: FolderTree },
  { title: "Orders", url: "/admin/orders", icon: ShoppingCart },
  { title: "Inventory", url: "/admin/inventory", icon: Warehouse },
  { title: "Delivery", url: "/admin/delivery", icon: Truck },
  { title: "Payments", url: "/admin/payments", icon: CreditCard },
  { title: "Coupons", url: "/admin/coupons", icon: Ticket },
  { title: "Customers", url: "/admin/customers", icon: Users },
  { title: "Blog", url: "/admin/blog", icon: FileText },
  { title: "Reviews", url: "/admin/reviews", icon: Star },
  { title: "Reports", url: "/admin/reports", icon: BarChart3 },
  { title: "Site Settings", url: "/admin/site-settings", icon: Settings },
];

export default function AdminLayout() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!loading && !user) {
      navigate("/admin/login");
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-muted/30">
        <Sidebar className="border-r">
          <SidebarContent>
            <div className="p-4 border-b">
              <img src={logo} alt="Madhu Prangan" className="h-10 mx-auto" />
              <p className="text-xs text-center text-muted-foreground mt-1">Admin Panel</p>
            </div>
            <SidebarGroup>
              <SidebarGroupLabel>Management</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <NavLink
                          to={item.url}
                          end={item.url === "/admin"}
                          className="hover:bg-muted/50"
                          activeClassName="bg-primary/10 text-primary font-medium"
                        >
                          <item.icon className="mr-2 h-4 w-4" />
                          <span>{item.title}</span>
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <div className="mt-auto p-4 border-t">
              <Button
                variant="ghost"
                className="w-full justify-start text-destructive hover:text-destructive"
                onClick={() => { signOut(); navigate("/admin/login"); }}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </SidebarContent>
        </Sidebar>

        <div className="flex-1 flex flex-col min-h-screen">
          <header className="h-14 bg-background border-b flex items-center px-4 gap-4 sticky top-0 z-10">
            <SidebarTrigger />
            <h2 className="font-semibold text-foreground">মধু প্রাঙ্গণ Admin</h2>
            <div className="ml-auto flex items-center gap-2">
              <Bell className="h-5 w-5 text-muted-foreground cursor-pointer hover:text-foreground" />
              <span className="text-sm text-muted-foreground">{user.email}</span>
            </div>
          </header>
          <main className="flex-1 p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
