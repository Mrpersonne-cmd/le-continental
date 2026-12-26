"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpDown,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  MessageCircle,
  Search,
  Smartphone,
  Store,
  TrendingUp,
} from "lucide-react";
import {
  WhatsAppProofModal,
  type WhatsAppProofOrder,
} from "@/components/admin/whatsapp-proof-modal";

type OrderFilterStatus = "en_attente" | "confirmee" | "livree";

type MockOrderItem = {
  id: string;
  qty: number;
  name: string;
  price: number;
};

type MockOrder = {
  id: string;
  dateLabel: string;
  clientName: string;
  phone: string;
  status: OrderFilterStatus;
  seller: string;
  realPrice: number | null;
  indicativeTotal: number;
  itemsCount: number;
  items: MockOrderItem[];
};

const STATUS_TABS: { key: "all" | OrderFilterStatus; label: string; count: number }[] = [
  { key: "all", label: "Toutes", count: 14 },
  { key: "en_attente", label: "En attente", count: 8 },
  { key: "confirmee", label: "Confirmées", count: 4 },
  { key: "livree", label: "Livrées", count: 2 },
];

const SELLERS = [
  "Tous les vendeurs",
  "Armand Mbida",
  "Christine N.",
  "Samuel Eto'o",
  "Diane M.",
];

const MOCK_ORDERS: MockOrder[] = [
  {
    id: "ord-1",
    dateLabel: "Aujourd'hui, 13h45",
    clientName: "Awa Michelle Mbarga",
    phone: "+237 677 89 45 12",
    status: "en_attente",
    seller: "Armand Mbida",
    realPrice: 58000,
    indicativeTotal: 61500,
    itemsCount: 1,
    items: [
      { id: "i1", qty: 1, name: "Robe Broderie Toghu (M)", price: 61500 },
    ],
  },
  {
    id: "ord-2",
    dateLabel: "Aujourd'hui, 11h15",
    clientName: "Jean-Pierre Kamga",
    phone: "+237 655 20 33 99",
    status: "confirmee",
    seller: "Christine N.",
    realPrice: 33500,
    indicativeTotal: 35000,
    itemsCount: 3,
    items: [
      { id: "i2", qty: 2, name: "Chemise Lin Classique (L)", price: 24000 },
      { id: "i3", qty: 1, name: "Écharpe Wax Douala", price: 11000 },
    ],
  },
  {
    id: "ord-3",
    dateLabel: "Aujourd'hui, 09h30",
    clientName: "Marcelle Fotso",
    phone: "+237 694 12 58 74",
    status: "en_attente",
    seller: "Samuel Eto'o",
    realPrice: null,
    indicativeTotal: 45000,
    itemsCount: 1,
    items: [
      { id: "i4", qty: 1, name: "Boubou Gandoura Brodé Main", price: 45000 },
    ],
  },
  {
    id: "ord-4",
    dateLabel: "Hier, 19h10",
    clientName: "Alain Patrick Nguema",
    phone: "+237 670 98 44 33",
    status: "livree",
    seller: "Diane M.",
    realPrice: 70000,
    indicativeTotal: 75000,
    itemsCount: 2,
    items: [
      { id: "i5", qty: 1, name: "Veste Saharienne Kribi (XL)", price: 42000 },
      { id: "i6", qty: 1, name: "Mocassins Cuir d'Akwa (43)", price: 33000 },
    ],
  },
  {
    id: "ord-5",
    dateLabel: "Hier, 17h40",
    clientName: "Béatrice Manga",
    phone: "+237 699 44 11 22",
    status: "livree",
    seller: "Armand Mbida",
    realPrice: null,
    indicativeTotal: 115000,
    itemsCount: 1,
    items: [
      { id: "i7", qty: 1, name: "Pagne Traditionnel Ndop Royal", price: 115000 },
    ],
  },
];

const priceFormatter = new Intl.NumberFormat("fr-FR");

function formatPrice(price: number) {
  return `${priceFormatter.format(price).replace(/\s/g, " ")} FCFA`;
}

function OrderStatusBadge({ status }: { status: OrderFilterStatus }) {
  if (status === "en_attente") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-teal-200/80 px-2.5 py-1 text-[11px] font-semibold text-teal-900">
        <span className="h-1.5 w-1.5 rounded-full bg-teal-800" />
        <span>En attente</span>
      </span>
    );
  }

  if (status === "confirmee") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-200/90 px-2.5 py-1 text-[11px] font-semibold text-emerald-900">
        <CheckCircle2 className="h-3 w-3" />
        <span>Confirmée</span>
      </span>
    );
  }

  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-teal-800">
      <CheckCircle2 className="h-3 w-3" />
      <span>Livrée</span>
    </span>
  );
}

export function OrdersManager() {
  const [search, setSearch] = useState("");
  const [activeStatus, setActiveStatus] = useState<"all" | OrderFilterStatus>(
    "all"
  );
  const [activeSeller, setActiveSeller] = useState("Tous les vendeurs");
  const [expandedOrderIds, setExpandedOrderIds] = useState<string[]>(["ord-1"]);
  const [selectedProofOrder, setSelectedProofOrder] =
    useState<WhatsAppProofOrder | null>(null);

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();

    return MOCK_ORDERS.filter((order) => {
      const matchesStatus =
        activeStatus === "all" || order.status === activeStatus;
      const matchesSeller =
        activeSeller === "Tous les vendeurs" || order.seller === activeSeller;
      const matchesQuery =
        !query ||
        order.clientName.toLowerCase().includes(query) ||
        order.phone.toLowerCase().includes(query) ||
        order.seller.toLowerCase().includes(query);

      return matchesStatus && matchesSeller && matchesQuery;
    });
  }, [activeSeller, activeStatus, search]);

  function toggleDetails(id: string) {
    setExpandedOrderIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Carte Performances du jour */}
      <section className="relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl bg-linear-to-br from-teal-800 to-teal-950 p-5 text-white shadow-sm">
        <div className="relative z-10">
          <p className="text-[11px] font-bold tracking-wider text-teal-200 uppercase">
            Performances du jour
          </p>
          <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-white">
            480 000 FCFA
          </p>
          <p className="mt-1 text-xs font-medium text-teal-100/90">
            14 commandes actives
          </p>
        </div>

        {/* Illustration billets empilés entourant l'icône tendance */}
        <div
          aria-hidden="true"
          className="relative -mr-3 h-20 w-32 shrink-0 select-none"
        >
          {/* Billet arrière (contour empilé en bas à gauche) */}
          <div className="absolute bottom-0 left-0 h-16 w-28 rounded-xl border-2 border-teal-400/20 bg-teal-400/5" />

          {/* Billet principal */}
          <div className="absolute right-0 top-0 flex h-16 w-28 items-center justify-center overflow-hidden rounded-xl border border-teal-300/20 bg-teal-400/15">
            {/* Coins arrondis façon billet */}
            <span className="absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full border border-teal-300/20 bg-teal-900/40" />
            <span className="absolute -right-2.5 -top-2.5 h-5 w-5 rounded-full border border-teal-300/20 bg-teal-900/40" />
            <span className="absolute -bottom-2.5 -left-2.5 h-5 w-5 rounded-full border border-teal-300/20 bg-teal-900/40" />
            <span className="absolute -bottom-2.5 -right-2.5 h-5 w-5 rounded-full border border-teal-300/20 bg-teal-900/40" />

            {/* Cercle central + icône tendance */}
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-teal-100 shadow-2xs">
              <TrendingUp className="h-5 w-5" />
            </span>
          </div>
        </div>
      </section>

      {/* Barre de recherche */}
      <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs transition focus-within:border-teal-700 focus-within:ring-2 focus-within:ring-teal-700/15">
        <Search className="h-4 w-4 shrink-0 text-slate-400" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Rechercher par nom, tél (+237)..."
          className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
        />
      </div>

      {/* Filtres de statut */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none [&::-webkit-scrollbar]:hidden">
        {STATUS_TABS.map((tab) => {
          const isActive = activeStatus === tab.key;

          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveStatus(tab.key)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                isActive
                  ? "bg-teal-800 text-white shadow-xs"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200/80"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-white text-slate-600"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filtres vendeurs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none [&::-webkit-scrollbar]:hidden">
        <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-bold tracking-wide text-slate-600 uppercase">
          <Store className="h-3.5 w-3.5 text-teal-700" />
          <span>Vendeur:</span>
        </span>

        {SELLERS.map((seller) => {
          const isActive = activeSeller === seller;

          return (
            <button
              key={seller}
              type="button"
              onClick={() => setActiveSeller(seller)}
              className={`shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                isActive
                  ? "bg-teal-900 text-white shadow-xs"
                  : "border border-slate-200/80 bg-white text-slate-700 hover:border-teal-600/40"
              }`}
            >
              {seller}
            </button>
          );
        })}
      </div>

      {/* En-tête Commandes Récentes */}
      <div className="flex items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-bold text-slate-900">
            Commandes Récentes
          </h2>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-teal-800">
            14 actives
          </span>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-slate-600">
          <ArrowUpDown className="h-3.5 w-3.5 text-teal-700" />
          <span>Tri: Plus récentes</span>
        </span>
      </div>

      {/* Liste des commandes */}
      <section className="flex flex-col gap-4">
        {filteredOrders.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-8 text-center text-sm text-slate-500 shadow-xs">
            Aucune commande ne correspond à vos filtres.
          </div>
        ) : (
          filteredOrders.map((order) => {
            const isExpanded = expandedOrderIds.includes(order.id);
            const isDelivered = order.status === "livree";

            return (
              <article
                key={order.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs"
              >
                {/* Infos client + badge statut */}
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">{order.dateLabel}</p>
                    <h3 className="mt-0.5 truncate text-base font-bold text-slate-900">
                      {order.clientName}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-600">
                      <Smartphone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span>{order.phone}</span>
                    </p>
                  </div>

                  <OrderStatusBadge status={order.status} />
                </div>

                {/* Bloc vendeur / prix réel négocié OU alerte prix non renseigné */}
                {order.realPrice !== null ? (
                  <div className="mt-3 rounded-xl border border-slate-200/70 bg-slate-50/90 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex min-w-0 items-center gap-1.5 text-xs font-semibold text-slate-700">
                        <Store className="h-3.5 w-3.5 shrink-0 text-teal-700" />
                        <span className="truncate">
                          Vendeur : {order.seller}
                        </span>
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          setSelectedProofOrder({
                            clientName: order.clientName,
                            seller: order.seller,
                            itemName:
                              order.items[0]?.name ?? "Article commandé",
                            indicativeTotal: order.indicativeTotal,
                            realPrice: order.realPrice!,
                          })
                        }
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-emerald-100/90 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 transition hover:bg-emerald-200/80"
                      >
                        <ImageIcon className="h-3 w-3" />
                        <span>Voir preuve WhatsApp</span>
                      </button>
                    </div>

                    <div className="my-2 border-t border-slate-200/70" />

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-500">
                        Prix réel négocié :
                      </span>
                      <span className="text-sm font-extrabold text-teal-800">
                        {formatPrice(order.realPrice)}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 flex items-center justify-between gap-2.5 rounded-xl border border-amber-200 bg-amber-50/90 p-3">
                    <div className="flex min-w-0 items-start gap-2.5">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-amber-900">
                          Prix réel non renseigné
                        </p>
                        <p className="mt-0.5 text-[11px] text-amber-700">
                          (En attente de saisie vendeur - {order.seller})
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-lg bg-amber-200/80 px-2 py-1 text-[10px] font-extrabold tracking-wide text-amber-900 uppercase">
                      {isDelivered ? "À régulariser" : "À relancer"}
                    </span>
                  </div>
                )}

                {/* Bloc articles & prix indicatif */}
                <div className="mt-3 rounded-xl border border-slate-200/70 bg-slate-50/70 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs text-slate-500">
                        {order.itemsCount}{" "}
                        {order.itemsCount > 1
                          ? "articles commandés"
                          : "article commandé"}
                      </p>
                      <p
                        className={`mt-0.5 text-base font-extrabold ${
                          isDelivered ? "text-slate-900" : "text-teal-800"
                        }`}
                      >
                        {formatPrice(order.indicativeTotal)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleDetails(order.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-teal-800 shadow-2xs transition hover:bg-slate-50"
                    >
                      <span>Détails</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="mt-2.5 flex flex-col gap-1.5 border-t border-slate-200/70 pt-2.5">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            <span className="shrink-0 rounded bg-teal-100/80 px-1.5 py-0.5 text-[11px] font-bold text-teal-800">
                              {item.qty}x
                            </span>
                            <span className="truncate font-medium text-slate-800">
                              {item.name}
                            </span>
                          </div>
                          <span className="shrink-0 font-semibold text-slate-600">
                            {formatPrice(item.price)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Actions en bas de carte */}
                <div className="mt-3.5 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                      isDelivered
                        ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        : "bg-emerald-600 text-white shadow-xs hover:bg-emerald-700"
                    }`}
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </button>

                  {order.status === "en_attente" && (
                    <button
                      type="button"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-teal-800 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-teal-900"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Valider</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })
        )}
      </section>

      <WhatsAppProofModal
        order={selectedProofOrder}
        onClose={() => setSelectedProofOrder(null)}
      />
    </div>
  );
}
