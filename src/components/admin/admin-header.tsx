"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, LogOut } from "lucide-react";

const PAGE_TITLES: Record<string, string> = {
  "/admin/produits": "Gérer les produits",
  "/admin/categories": "Gérer les catégories",
  "/admin/commandes": "Voir les commandes",
  "/admin/stock": "Gérer le stock",
  "/admin/vendeurs": "Gérer les vendeurs",
};

export function AdminHeader() {
  const pathname = usePathname();
  const isDashboard = pathname === "/admin";
  const pageTitle = PAGE_TITLES[pathname] ?? "Administration";

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-3.5">
        {isDashboard ? (
          <div>
            <div className="flex items-center gap-2.5">
              {/* Emplacement du logo (cercle gris prêt à recevoir votre image) */}
              <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full bg-gray-300" />
              <h1 className="text-lg font-bold tracking-tight text-teal-800">
                Tableau de bord Admin
              </h1>
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <span className="h-2 w-2 rounded-full bg-teal-800" />
              <span>Le Continental</span>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              aria-label="Retour au tableau de bord"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-800 transition hover:bg-slate-100"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <h1 className="text-lg font-bold tracking-tight text-slate-900">
              {pageTitle}
            </h1>
          </div>
        )}

        <form action="/auth/signout" method="post">
          <button
            type="submit"
            aria-label="Déconnexion"
            title="Déconnexion"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition hover:bg-slate-200 hover:text-slate-900"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </form>
      </div>
    </header>
  );
}
