import { Suspense } from "react";
import { redirect } from "next/navigation";
import { LogOut } from "lucide-react";
import { getUserRole } from "@/lib/auth";
import { AdminBottomNav } from "@/components/admin/admin-bottom-nav";

async function AdminGuard({ children }: { children: React.ReactNode }) {
  const role = await getUserRole();

  if (role !== "admin") {
    redirect("/connexion");
  }

  return (
    <div className="min-h-screen bg-[#F6F9F9] pb-28">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-3.5">
          <div>
            <div className="flex items-center gap-2.5">
              {/* Emplacement du logo (cercle gris prêt à recevoir votre image) */}
              <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full bg-gray-300" />
              <h1 className="text-lg font-bold tracking-tight text-[#0D7369]">
                Tableau de bord Admin
              </h1>
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <span className="h-2 w-2 rounded-full bg-[#0D7369]" />
              <span>Le Continental</span>
            </div>
          </div>

          <form action="/auth/signout" method="post">
            <button
              type="submit"
              aria-label="Déconnexion"
              title="Déconnexion"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition hover:bg-slate-200 hover:text-slate-900"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </form>
        </div>
      </header>

      {/* Contenu */}
      <main className="mx-auto max-w-lg px-4 py-5">{children}</main>

      {/* Navigation basse */}
      <AdminBottomNav />
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F6F9F9] text-sm text-slate-500">
          Chargement...
        </div>
      }
    >
      <AdminGuard>{children}</AdminGuard>
    </Suspense>
  );
}
