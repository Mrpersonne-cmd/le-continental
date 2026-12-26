import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getUserRole } from "@/lib/auth";
import { AdminFloatingNav } from "@/components/admin/admin-floating-nav";
import { AdminHeader } from "@/components/admin/admin-header";

async function AdminGuard({ children }: { children: React.ReactNode }) {
  const role = await getUserRole();

  if (role !== "admin") {
    redirect("/connexion");
  }

  return (
    <div className="min-h-screen bg-[#F6F9F9] pb-28">
      <AdminHeader />
      <main className="mx-auto max-w-lg px-4 py-5">{children}</main>
      <AdminFloatingNav />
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
