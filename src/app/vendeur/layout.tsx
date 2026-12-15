import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getUserRole } from "@/lib/auth";

async function VendeurGuard({ children }: { children: React.ReactNode }) {
  const role = await getUserRole();

  if (role !== "seller") {
    redirect("/connexion");
  }

  return <>{children}</>;
}

export default function VendeurLayout({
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
      <VendeurGuard>{children}</VendeurGuard>
    </Suspense>
  );
}