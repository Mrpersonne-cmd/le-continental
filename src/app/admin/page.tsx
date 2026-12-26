import Link from "next/link";
import {
  AlertTriangle,
  Archive,
  Banknote,
  ChevronRight,
  Shapes,
  ShoppingBag,
  ShoppingCart,
  Tag,
  Users,
  Warehouse,
} from "lucide-react";
import { NotifyClientsTrigger } from "@/components/admin/notify-clients-modal";
import { NotifyInterestedTrigger } from "@/components/admin/notify-interested-modal";

// Données d'exemple (à remplacer ensuite par les requêtes Supabase)
const outOfStockAlerts = [
  {
    id: "1",
    name: "Chemise Lin Bamiléké Traditionnelle Broderie",
    stock: 0,
    interestedClients: [
      { id: "c1", fullName: "Awa Michelle Mbarga", phone: "+237 677 89 45 12" },
      { id: "c2", fullName: "Jean-Pierre Kamga", phone: "+237 655 20 33 99" },
      { id: "c3", fullName: "Marcelle Fotso", phone: "+237 694 12 58 74" },
      { id: "c4", fullName: "Alain Patrick Nguema", phone: "+237 670 98 44 33" },
    ],
  },
  {
    id: "2",
    name: "Robe Kaba Moderne Wax Africain Douala",
    stock: 0,
    interestedClients: [
      { id: "c5", fullName: "Béatrice Manga", phone: "+237 699 44 11 22" },
      { id: "c6", fullName: "Clarisse Ndong", phone: "+237 672 15 63 80" },
      { id: "c7", fullName: "Sandrine Etoundi", phone: "+237 690 31 40 19" },
      { id: "c8", fullName: "Mireille Nkeng", phone: "+237 656 77 12 04" },
      { id: "c9", fullName: "Hélène Fouda", phone: "+237 678 55 91 27" },
      { id: "c10", fullName: "Nadine Tchatchoua", phone: "+237 691 28 64 53" },
    ],
  },
];

export default function AdminPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Statistiques principales (3 cartes) */}
      <section className="grid grid-cols-3 gap-3">
        {/* Total produits */}
        <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs">
          <div className="flex items-center justify-between gap-1">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Archive className="h-4 w-4" />
            </span>
            <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[11px] font-bold text-teal-800">
              +4
            </span>
          </div>
          <p className="mt-3 text-xs text-slate-500">Total produits</p>
          <p className="mt-0.5 text-2xl font-extrabold text-slate-900">128</p>
          <p className="mt-1 text-[11px] font-semibold text-teal-700">
            Catalogue actif
          </p>
        </div>

        {/* En attente */}
        <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs">
          <div className="flex items-center justify-between gap-1">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <ShoppingBag className="h-4 w-4" />
            </span>
            <span className="rounded-full bg-teal-700 px-2 py-0.5 text-[10px] font-semibold text-white">
              Urgent
            </span>
          </div>
          <p className="mt-3 text-xs text-slate-500">En attente</p>
          <p className="mt-0.5 text-2xl font-extrabold text-teal-700">14</p>
          <p className="mt-1 text-[11px] text-slate-500">À traiter</p>
        </div>

        {/* En rupture */}
        <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs">
          <div className="flex items-center justify-between gap-1">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <AlertTriangle className="h-4 w-4" />
            </span>
            <span className="rounded-full bg-red-700 px-2 py-0.5 text-[10px] font-semibold text-white">
              Alerte
            </span>
          </div>
          <p className="mt-3 text-xs text-slate-500">En rupture</p>
          <p className="mt-0.5 text-2xl font-extrabold text-red-600">3</p>
          <p className="mt-1 text-[11px] font-medium text-red-600">
            Réappro requis
          </p>
        </div>
      </section>

      {/* Aperçu des Revenus */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Banknote className="h-4 w-4" />
            </span>
            <h2 className="text-base font-bold text-slate-900">
              Aperçu des Revenus
            </h2>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-teal-700">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-700" />
            Temps réel
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 divide-x divide-slate-200">
          <div className="pr-3.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-slate-500">Semaine en cours</span>
              <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[11px] font-bold text-teal-800">
                +12%
              </span>
            </div>
            <p className="mt-2 text-lg font-extrabold tracking-tight text-slate-900">
              1 450 000{" "}
              <span className="text-xs font-semibold text-slate-600">FCFA</span>
            </p>
            <p className="mt-1 text-xs font-medium text-teal-700">
              vs sem. passée
            </p>
          </div>

          <div className="pl-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-slate-500">Mois en cours</span>
              <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[11px] font-bold text-teal-800">
                +8%
              </span>
            </div>
            <p className="mt-2 text-lg font-extrabold tracking-tight text-slate-900">
              5 820 000{" "}
              <span className="text-xs font-semibold text-slate-600">FCFA</span>
            </p>
            <p className="mt-1 text-xs font-medium text-teal-700">
              vs mois passé
            </p>
          </div>
        </div>
      </section>

      {/* Actions Rapides */}
      <section className="flex flex-col gap-3.5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">
            Actions Rapides
          </h2>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            6 modules
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          {/* Gérer les produits (Sarcelle / Teal) */}
          <Link
            href="/admin/produits"
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-teal-600/40"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-100 bg-teal-50 text-teal-700">
                <Tag className="h-5 w-5" />
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
            </div>
            <div className="mt-4">
              <p className="text-sm font-bold text-slate-900">
                Gérer les produits
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Catalogue, prix &amp; fiches
              </p>
            </div>
          </Link>

          {/* Gérer les catégories (Indigo / Bleu-violet) */}
          <Link
            href="/admin/categories"
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-indigo-500/40"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600">
                <Shapes className="h-5 w-5" />
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
            </div>
            <div className="mt-4">
              <p className="text-sm font-bold text-slate-900">
                Gérer les catégories
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Rayons, wax, lin &amp; access.
              </p>
            </div>
          </Link>

          {/* Voir les commandes (Vert émeraude) */}
          <Link
            href="/admin/commandes"
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-emerald-600/40"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600">
                <ShoppingCart className="h-5 w-5" />
              </span>
              <span className="shrink-0 rounded-full bg-teal-700 px-2 py-0.5 text-[10px] font-semibold text-white">
                14 attente
              </span>
            </div>
            <div className="mt-4">
              <p className="text-sm font-bold text-slate-900">
                Voir les commandes
              </p>
              <p className="mt-1 text-xs text-slate-500">
                14 en attente, WhatsApp
              </p>
            </div>
          </Link>

          {/* Gérer le stock (Ambre / Jaune-ocre) */}
          <Link
            href="/admin/stock"
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-amber-500/40"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-200/80 bg-amber-50 text-amber-700">
                <Warehouse className="h-5 w-5" />
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
            </div>
            <div className="mt-4">
              <p className="text-sm font-bold text-slate-900">Gérer le stock</p>
              <p className="mt-1 text-xs text-slate-500">
                Inventaire &amp; seuils globaux
              </p>
            </div>
          </Link>

          {/* Gérer les vendeurs (Sarcelle / Teal) */}
          <Link
            href="/admin/vendeurs"
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-teal-600/40"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-100 bg-teal-50 text-teal-700">
                <Users className="h-5 w-5" />
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
            </div>
            <div className="mt-4">
              <p className="text-sm font-bold text-slate-900">
                Gérer les vendeurs
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Ajouter ou supprimer des vendeurs
              </p>
            </div>
          </Link>
        </div>

        {/* 6e module pleine largeur : Notifier tous les clients + popup */}
        <NotifyClientsTrigger clientsCount={342} />
      </section>

      {/* Alertes & Urgences Réappro */}
      <section className="flex flex-col gap-3.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Alertes &amp; Urgences Réappro
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Produits en rupture et forte demande
            </p>
          </div>
          <Link
            href="/admin/stock"
            className="shrink-0 text-xs font-semibold text-teal-700 hover:underline"
          >
            Voir tout ({outOfStockAlerts.length})
          </Link>
        </div>

        <div className="flex flex-col gap-4">
          {outOfStockAlerts.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200/80 border-l-4 border-l-red-700 bg-white p-4 shadow-xs"
            >
              <div className="flex gap-3.5">
                {/* Emplacement image produit */}
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gray-300 text-xs font-medium text-gray-500">
                  img
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold leading-snug text-slate-900">
                    {item.name}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-semibold text-red-700">
                      Rupture de Stock
                    </span>
                    <span className="text-xs text-slate-600">
                      {item.interestedClients.length} demandes clients
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-red-600">
                    Stock actuel : {item.stock} unité
                  </p>
                </div>
              </div>

              <NotifyInterestedTrigger
                productName={item.name}
                stock={item.stock}
                clients={item.interestedClients}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
