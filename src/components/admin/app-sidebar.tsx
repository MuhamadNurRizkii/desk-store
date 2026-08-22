"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Package,
  Users,
} from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { logout } from "@/app/auth/actions";
import { usePathname } from "next/navigation";

const MENU = [
  {
    icon: <LayoutDashboard className="w-5 h-5" />,
    name: "Dashboard",
    href: "/admin",
  },
  {
    icon: <Package className="w-5 h-5" />,
    name: "Produk",
    href: "/admin/products",
  },
  {
    icon: <ClipboardList className="w-5 h-5" />,
    name: "Pesanan",
    href: "/admin/orders",
  },
  {
    icon: <Users className="w-5 h-5" />,
    name: "Pengguna",
    href: "/admin/users",
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  return (
    <Sidebar className="p-2">
      <SidebarHeader>
        <h1 className="text-center text-xl font-bold text-green-600">
          DeskStore
        </h1>
      </SidebarHeader>
      <SidebarContent className="mt-10">
        <SidebarGroup>
          <SidebarMenu>
            {MENU.map((menu) => (
              <Link
                key={menu.href}
                href={menu.href}
                className={`${pathname === menu.href ? "border-b border-green-600 bg-green-50 text-green-600 rounded-sm" : ""} mt-3 text-gray-600 text-sm hover:border-b hover: border-green-600 hover:text-green-600  p-2`}
              >
                <SidebarMenuItem className="flex gap-4 items-center">
                  {menu.icon} <span>{menu.name}</span>
                </SidebarMenuItem>
              </Link>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <Button
          onClick={() => logout()}
          className={
            "w-full bg-red-50 text-red-600 border border-red-600 hover:bg-red-600  hover:text-white cursor-pointer"
          }
        >
          <LogOut /> Keluar
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
