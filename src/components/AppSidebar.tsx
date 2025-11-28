import { Link, useLocation } from 'react-router-dom';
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
import { Timer, Trophy, Target, User, Smartphone } from 'lucide-react';

export function AppSidebar() {
  const location = useLocation();
  
  const menuItems = [
    { title: 'Timer', icon: Timer, href: '/' },
    { title: 'Challenges', icon: Target, href: '/challenges' },
    { title: 'Competition', icon: Trophy, href: '/competition' },
    { title: 'Profile', icon: User, href: '/profile' },
  ];

  return (
    <Sidebar className="border-r-0">
      <SidebarHeader className="border-b bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="flex items-center gap-3 px-4 py-4">
          <div className="bg-white rounded-full p-2">
            <Smartphone className="text-purple-600" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">PhoneFree</h1>
            <p className="text-xs text-purple-100">Live More, Scroll Less</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="bg-sidebar">
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground">Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild isActive={location.pathname === item.href}>
                    <Link to={item.href} className="flex items-center gap-3">
                      <item.icon className="h-5 w-5" />
                      <span className="font-medium">{item.title}</span>
                    </Link>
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