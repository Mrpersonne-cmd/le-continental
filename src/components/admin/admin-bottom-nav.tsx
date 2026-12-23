"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Archive, ClipboardList, LayoutGrid } from "lucide-react";

const bottomNavItems = [
  { href: "/admin", label: "Tableau de bord", icon: LayoutGrid, exact: true },
  {
    href: "/admin/commandes",
    label: "Commandes",
    icon: ClipboardList,
    exact: false,
  },
  { href: "/admin/stock", label: "Stock", icon: Archive, exact: false },
];

export function AdminBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-lg grid-cols-3 py-2">
        {bottomNavItems.map((item) => {
          const isActive = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 py-1 text-xs transition ${
                isActive
                  ? "font-semibold text-[#0D7369]"
                  : "font-medium text-slate-500 hover:text-slate-900"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
