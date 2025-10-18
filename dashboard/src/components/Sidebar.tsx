"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, LayoutDashboard, HardHat, Truck, DollarSign, Shield } from "lucide-react";
import clsx from "clsx";

const navItems = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: Building2 },
  { href: "/equipment", label: "Equipment", icon: Truck },
  { href: "/finance", label: "Finance", icon: DollarSign },
  { href: "/safety", label: "Safety", icon: Shield },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden md:flex md:flex-col w-64 border-r bg-white">
      <div className="h-16 flex items-center px-6 border-b">
        <div className="flex items-center gap-2 font-semibold">
          <HardHat className="h-5 w-5 text-amber-600" />
          <span>Constructo</span>
        </div>
      </div>
      <nav className="flex-1 p-3">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={clsx(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                    active
                      ? "bg-amber-50 text-amber-800 border border-amber-200"
                      : "text-gray-700 hover:bg-gray-50"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
