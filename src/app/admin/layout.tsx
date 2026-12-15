import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getUserRole } from "@/lib/auth";

async function AdminGuard({ children }: { children: React.ReactNode }) {
  const role = await getUserRole();

  if (role !== "admin") {
    redirect("/connexion");
  }

  return <>{children}</>;
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-sm text-muted-foreground">Chargement...</div>
      }
    >
      <AdminGuard>{children}</AdminGuard>
    </Suspense>
  );
}