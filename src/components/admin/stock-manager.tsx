"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  Archive,
  Check,
  CheckCircle2,
  PlusSquare,
  Search,
  SlidersHorizontal,
  X,
  XCircle,
} from "lucide-react";
import { LOW_STOCK_THRESHOLD } from "@/lib/constant";

type MockStockItem = {
  id: string;
  categoryKey: string;
  categoryLabel: string;
  name: string;
  price: number;
  stock: number;
};

const STOCK_FILTERS = [
  { key: "all", label: "Tous (134)" },
  { key: "pret-a-porter", label: "Prêt-à-porter" },
  { key: "maroquinerie", label: "Maroquinerie" },
  { key: "chaussures", label: "Chaussures" },
  { key: "accessoires", label: "Accessoires" },
];

const MOCK_STOCK_ITEMS: MockStockItem[] = [
  {
    id: "1",
    categoryKey: "pret-a-porter",
    categoryLabel: "COUTURE FEMME",
    name: "Robe Soie & Wax Royal",
    price: 42000,
    stock: 0,
  },
  {
    id: "2",
    categoryKey: "maroquinerie",
    categoryLabel: "MAROQUINERIE",
    name: "Sac Cuir Artisanal Maroua",
    price: 35000,
    stock: 2,
  },
  {
    id: "3",
    categoryKey: "pret-a-porter",
    categoryLabel: "MODE HOMME",
    name: "Chemise Lin Bamiléké",
    price: 24500,
    stock: 18,
  },
  {
    id: "4",
    categoryKey: "chaussures",
    categoryLabel: "CHAUSSURES",
    name: "Mocassins Cuir d'Akwa",
    price: 29000,
    stock: 14,
  },
  {
    id: "5",
    categoryKey: "pret-a-porter",
    categoryLabel: "VESTES",
    name: "Veste Saharienne Kribi",
    price: 38500,
    stock: 1,
  },
  {
    id: "6",
    categoryKey: "accessoires",
    categoryLabel: "ACCESSOIRES",
    name: "Écharpe Ndop Moderne",
    price: 12500,
    stock: 0,
  },
];

const priceFormatter = new Intl.NumberFormat("fr-FR");

function formatPrice(price: number) {
  return `${priceFormatter.format(price).replace(/\s/g, " ")} FCFA`;
}

function getStockStatus(stock: number) {
  if (stock === 0) return "out" as const;
  if (stock <= LOW_STOCK_THRESHOLD) return "low" as const;
  return "normal" as const;
}

function StockStatusPill({ stock }: { stock: number }) {
  const status = getStockStatus(stock);

  if (status === "out") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1 text-[11px] font-semibold text-red-700">
        <XCircle className="h-3.5 w-3.5 shrink-0" />
        <span>0 en stock — Rupture !</span>
      </span>
    );
  }

  if (status === "low") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-100/90 px-3 py-1 text-[11px] font-semibold text-amber-800">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
        <span>
          {stock} {stock > 1 ? "restants" : "restant"} — Critique
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800">
      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
      <span>{stock} en stock — Normal</span>
    </span>
  );
}

export function StockManager() {
  const [search, setSearch] = useState("");
  const [alertsOnly, setAlertsOnly] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [activePanel, setActivePanel] = useState<{
    itemId: string;
    mode: "restock" | "adjust";
  } | null>(null);
  const [quantityInput, setQuantityInput] = useState("");

  function toggleStockPanel(itemId: string, mode: "restock" | "adjust") {
    if (activePanel?.itemId === itemId && activePanel.mode === mode) {
      setActivePanel(null);
      setQuantityInput("");
      return;
    }
    setActivePanel({ itemId, mode });
    setQuantityInput("");
  }

  function closeStockPanel() {
    setActivePanel(null);
    setQuantityInput("");
  }

  function handleStockPanelSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activePanel) return;

    const qty = Number.parseInt(quantityInput, 10);
    const minAllowed = activePanel.mode === "restock" ? 1 : 0;
    if (Number.isNaN(qty) || qty < minAllowed) return;

    // La mise à jour réelle du stock dans Supabase sera branchée dans la phase backend
    closeStockPanel();
  }

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return MOCK_STOCK_ITEMS.filter((item) => {
      const matchesAlerts = !alertsOnly || item.stock <= LOW_STOCK_THRESHOLD;
      const matchesCategory =
        activeCategory === "all" || item.categoryKey === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query);

      return matchesAlerts && matchesCategory && matchesQuery;
    });
  }, [activeCategory, alertsOnly, search]);

  return (
    <div className="flex flex-col gap-4">
      {/* Sous-titre Inventaire */}
      <div className="flex items-center gap-2 text-xs">
        <Archive className="h-4 w-4 shrink-0 text-teal-800" />
        <span className="text-slate-600">Inventaire :</span>
        <span className="font-bold text-teal-800">Stock global centralisé</span>
      </div>

      {/* 3 cartes KPI */}
      <section className="grid grid-cols-3 gap-3">
        {/* En stock */}
        <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs">
          <div className="flex items-center justify-between gap-1">
            <span className="text-xs font-medium text-slate-500">En stock</span>
            <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-700" />
          </div>
          <p className="mt-1.5 text-xl font-extrabold text-slate-900">125</p>
          <p className="mt-0.5 text-[11px] font-semibold text-teal-700">
            Disponibles
          </p>
        </div>

        {/* Critique */}
        <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs">
          <div className="flex items-center justify-between gap-1">
            <span className="text-xs font-medium text-slate-500">Critique</span>
            <AlertTriangle className="h-4 w-4 shrink-0 text-teal-800" />
          </div>
          <p className="mt-1.5 text-xl font-extrabold text-slate-900">6</p>
          <p className="mt-0.5 text-[11px] font-medium text-slate-600">
            Seuil bas
          </p>
        </div>

        {/* Rupture */}
        <div className="min-w-0 rounded-2xl border border-red-200/80 bg-red-100/80 p-3.5 shadow-xs">
          <div className="flex items-center justify-between gap-1">
            <span className="text-xs font-semibold text-red-700">Rupture</span>
            <AlertCircle className="h-4 w-4 shrink-0 text-red-700" />
          </div>
          <p className="mt-1.5 text-xl font-extrabold text-red-700">3</p>
          <p className="mt-0.5 text-[11px] font-semibold text-red-700">
            Urgents
          </p>
        </div>
      </section>

      {/* Barre de recherche */}
      <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs transition focus-within:border-teal-700 focus-within:ring-2 focus-within:ring-teal-700/15">
        <Search className="h-4 w-4 shrink-0 text-slate-500" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Rechercher un produit..."
          className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
        />
      </div>

      {/* Filtre Alertes et ruptures uniquement */}
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-100/80 text-base font-extrabold text-red-700">
            !
          </span>
          <div>
            <p className="text-sm font-bold text-slate-900">
              Alertes et ruptures uniquement
            </p>
            <p className="text-xs text-slate-500">
              Afficher les articles nécessitant action
            </p>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={alertsOnly}
          aria-label="Afficher uniquement les alertes et ruptures"
          onClick={() => setAlertsOnly((prev) => !prev)}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition ${
            alertsOnly ? "bg-teal-700" : "bg-slate-200"
          }`}
        >
          <span
            className={`h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
              alertsOnly ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {/* Pills de filtres catégories */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none [&::-webkit-scrollbar]:hidden">
        {STOCK_FILTERS.map((filter) => {
          const isActive = activeCategory === filter.key;

          return (
            <button
              key={filter.key}
              type="button"
              onClick={() => setActiveCategory(filter.key)}
              className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                isActive
                  ? "bg-teal-800 text-white shadow-xs"
                  : "border border-slate-200/80 bg-white text-slate-700 hover:border-teal-600/40"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Liste des articles en stock */}
      <section className="flex flex-col gap-4">
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-8 text-center text-sm text-slate-500 shadow-xs">
            Aucun article trouvé avec ces filtres.
          </div>
        ) : (
          filteredItems.map((item) => {
            const status = getStockStatus(item.stock);
            const leftBorderClass =
              status === "out"
                ? "border-l-red-700"
                : status === "low"
                  ? "border-l-amber-500"
                  : "border-l-emerald-700";
            const statusDotClass =
              status === "out"
                ? "bg-red-700"
                : status === "low"
                  ? "bg-amber-500"
                  : "bg-emerald-700";

            const openPanelMode =
              activePanel?.itemId === item.id ? activePanel.mode : null;
            const isRestockMode = openPanelMode === "restock";

            return (
              <article
                key={item.id}
                className={`overflow-hidden rounded-2xl border border-slate-200/80 border-l-4 ${leftBorderClass} bg-white shadow-xs`}
              >
                <div className="p-4">
                  <div className="flex items-start gap-3.5">
                    {/* Vignette produit */}
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gray-300 text-xs font-medium text-gray-500">
                      img
                    </div>

                    {/* Détails produit */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                          {item.categoryLabel}
                        </span>
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-full ${statusDotClass}`}
                        />
                      </div>

                      <h2 className="mt-0.5 truncate text-base font-bold text-slate-900">
                        {item.name}
                      </h2>

                      <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                        <span className="text-sm font-extrabold text-teal-800">
                          {formatPrice(item.price)}
                        </span>
                        <span className="text-xs text-slate-500">
                          Stock global
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Pied de carte : statut + bouton d'action */}
                  <div className="mt-3.5 flex items-center justify-between gap-2">
                    <StockStatusPill stock={item.stock} />

                    {status === "out" ? (
                      <button
                        type="button"
                        onClick={() => toggleStockPanel(item.id, "restock")}
                        aria-expanded={openPanelMode === "restock"}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-teal-800 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-teal-900"
                      >
                        <PlusSquare className="h-3.5 w-3.5" />
                        <span>Réappro</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleStockPanel(item.id, "adjust")}
                        aria-expanded={openPanelMode === "adjust"}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-teal-800 transition hover:bg-slate-200"
                      >
                        <SlidersHorizontal className="h-3.5 w-3.5" />
                        <span>Ajuster</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Panneau intégré Réappro / Ajuster */}
                {openPanelMode && (
                  <form
                    onSubmit={handleStockPanelSubmit}
                    className="border-t border-slate-100 bg-slate-50/80 px-4 py-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-bold text-teal-800">
                        {isRestockMode ? (
                          <>
                            <PlusSquare className="h-3.5 w-3.5" />
                            <span>Ajouter au stock</span>
                          </>
                        ) : (
                          <>
                            <SlidersHorizontal className="h-3.5 w-3.5" />
                            <span>Définir la quantité</span>
                          </>
                        )}
                      </span>
                      <span className="text-slate-500">
                        Actuel :{" "}
                        <strong className="font-bold text-slate-900">
                          {item.stock}
                        </strong>
                      </span>
                    </div>

                    <div className="mt-2.5 flex items-center gap-2">
                      <input
                        type="number"
                        min={isRestockMode ? 1 : 0}
                        required
                        autoFocus
                        value={quantityInput}
                        onChange={(event) =>
                          setQuantityInput(event.target.value)
                        }
                        placeholder={
                          isRestockMode
                            ? "Quantité à ajouter..."
                            : "Nouveau stock exact..."
                        }
                        className="min-w-0 flex-1 rounded-xl border border-teal-700/70 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
                      />

                      <button
                        type="submit"
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-teal-800 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-teal-900"
                      >
                        <Check className="h-4 w-4" />
                        <span>Valider</span>
                      </button>

                      <button
                        type="button"
                        onClick={closeStockPanel}
                        aria-label="Fermer le panneau de stock"
                        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                )}
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}
