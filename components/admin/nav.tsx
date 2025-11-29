"use client";

import { cn } from "@/lib/utils";
import {
  BadgeDollarSign,
  LayoutDashboard,
  PlusCircle,
  Settings,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  {
    href: "/admin/tournament/create",
    label: "Create Tournament",
    icon: PlusCircle,
  },
  { href: "/admin/players", label: "Players", icon: Users },
  { href: "/admin/payments", label: "Payments", icon: BadgeDollarSign },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="w-full border-b bg-card/60 backdrop-blur sticky top-0 supports-[backdrop-filter]:bg-card/40">
      <div className="max-w-6xl mx-auto flex items-center gap-6 px-4 py-3">
        <h1 className="font-bold text-xl tracking-tight text-primary">
          Admin Panel
        </h1>

        <div className="flex items-center gap-1 ml-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-all",
                  "hover:bg-primary/10 hover:text-primary",
                  active &&
                    "bg-primary/20 text-primary font-semibold border border-primary/40"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
