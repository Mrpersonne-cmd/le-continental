"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Archive,
  Pencil,
  PlusCircle,
  Search,
  Trash2,
} from "lucide-react";
import {
  ProductFormModal,
  type EditableProduct,
} from "@/components/admin/add-product-modal";
import { DeleteConfirmModal } from "@/components/admin/delete-confirm-modal";
import { LOW_STOCK_THRESHOLD } from "@/lib/constant";

type MockProduct = {
  id: string;
  reference: string;
  categoryKey: string;
  categoryLabel: string;
  name: string;
  price: number;
  stock: number;
};

const CATEGORY_FILTERS = [
  { key: "all", label: "Tous", count: 128 },
  { key: "robes-wax", label: "Robes & Wax", count: 36 },
  { key: "vetements-trad", label: "Vêtements Trad.", count: 42 },
  { key: "chaussures", label: "Chaussures", count: 18 },
  { key: "tissus-pagnes", label: "Tissus & Pagnes", count: 15 },
  { key: "accessoires", label: "Accessoires", count: 17 },
];

const MOCK_PRODUCTS: MockProduct[] = [
  {
    id: "1",
    reference: "#KM-108",
    categoryKey: "robes-wax",
    categoryLabel: "ROBES & WAX",
    name: "Robe Évasée Ankara Wax Prestige",
    price: 28500,
    stock: 14,
  },
  {
    id: "2",
    reference: "#KM-204",
    categoryKey: "vetements-trad",
    categoryLabel: "VÊTEMENTS TRAD.",
    name: "Boubou Gandoura Brodé Main Sawa",
    price: 45000,
    stock: 8,
  },
  {
    id: "3",
    reference: "#KM-312",
    categoryKey: "chaussures",
    categoryLabel: "CHAUSSURES",
    name: "Sandales Cuir Véritable Maroua Artisan",
    price: 16500,
    stock: 2,
  },
  {
    id: "4",
    reference: "#KM-350",
    categoryKey: "tissus-pagnes",
    categoryLabel: "TISSUS & PAGNES",
    name: "Pagne Traditionnel Ndop Bamiléké Royal",
    price: 65000,
    stock: 0,
  },
  {
    id: "5",
    reference: "#KM-409",
    categoryKey: "accessoires",
    categoryLabel: "ACCESSOIRES",
    name: "Sac à Main Perlé Royal Grassfield",
    price: 22000,
    stock: 5,
  },
];

const priceFormatter = new Intl.NumberFormat("fr-FR");

function formatPrice(price: number) {
  return `${priceFormatter.format(price).replace(/\s/g, " ")} FCFA`;
}

function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-2.5 py-1 text-[11px] font-semibold text-red-700">
        <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
        <span>Rupture (0)</span>
      </span>
    );
  }

  if (stock <= LOW_STOCK_THRESHOLD) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-100/90 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
        <AlertTriangle className="h-3 w-3 shrink-0" />
        <span>Stock critique : {stock}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
      <span>Stock : {stock}</span>
    </span>
  );
}

export function ProductsManager() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<EditableProduct | null>(
    null
  );
  const [deletingProduct, setDeletingProduct] = useState<MockProduct | null>(
    null
  );

  function openCreateModal() {
    setEditingProduct(null);
    setIsModalOpen(true);
  }

  function openEditModal(product: MockProduct) {
    setEditingProduct({
      id: product.id,
      name: product.name,
      categoryKey: product.categoryKey,
      price: product.price,
      stock: product.stock,
    });
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingProduct(null);
  }

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return MOCK_PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.categoryKey === activeCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.reference.toLowerCase().includes(query) ||
        product.categoryLabel.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, search]);

  return (
    <div className="flex flex-col gap-4">
      {/* Carte résumé Catalogue actif + Bouton Nouveau */}
      <section className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <Archive className="h-4 w-4 shrink-0 text-teal-700" />
            <span>Catalogue actif</span>
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-slate-900">128</span>
            <span className="text-xs text-slate-500">articles</span>
          </div>
        </div>
        
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-teal-800 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-teal-900"
        >
          <PlusCircle className="h-4 w-4" />
          <span>Nouveau</span>
        </button>
      </section>

      {/* Barre de recherche */}
      <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs transition focus-within:border-teal-700 focus-within:ring-2 focus-within:ring-teal-700/15">
        <Search className="h-4 w-4 shrink-0 text-slate-500" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Rechercher un produit, référence..."
          className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
        />
      </div>

      {/* Filtres catégories */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none [&::-webkit-scrollbar]:hidden">
        {CATEGORY_FILTERS.map((category) => {
          const isActive = activeCategory === category.key;

          return (
            <button
              key={category.key}
              type="button"
              onClick={() => setActiveCategory(category.key)}
              className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                isActive
                  ? "bg-teal-800 text-white shadow-xs"
                  : "border border-slate-200/80 bg-white text-slate-700 hover:border-teal-600/40"
              }`}
            >
              {category.label} ({category.count})
            </button>
          );
        })}
      </div>

      {/* Liste des produits */}
      <section className="flex flex-col gap-3.5">
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-8 text-center text-sm text-slate-500 shadow-xs">
            Aucun produit ne correspond à votre recherche.
          </div>
        ) : (
          filteredProducts.map((product) => {
            const isOutOfStock = product.stock === 0;

            return (
              <article
                key={product.id}
                className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs"
              >
                {/* Vignette produit */}
                <div
                  className={`relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl ${
                    isOutOfStock ? "bg-slate-400" : "bg-gray-300"
                  }`}
                >
                  {isOutOfStock ? (
                    <span className="rounded-md bg-red-600 px-2 py-0.5 text-[11px] font-bold text-white shadow-xs">
                      Épuisé
                    </span>
                  ) : (
                    <>
                      <span className="absolute left-1.5 top-1.5 rounded-md bg-white/95 px-1.5 py-0.5 text-[10px] font-bold text-slate-700 shadow-2xs">
                        {product.reference}
                      </span>
                      <span className="text-xs font-medium text-gray-500">
                        img
                      </span>
                    </>
                  )}
                </div>

                {/* Infos produit */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`truncate text-[11px] font-bold tracking-wide uppercase ${
                        isOutOfStock ? "text-slate-500" : "text-teal-700"
                      }`}
                    >
                      {product.categoryLabel}
                    </span>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(product)}
                        aria-label={`Modifier ${product.name}`}
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-teal-700"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingProduct(product)}
                        aria-label={`Supprimer ${product.name}`}
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-red-600 transition hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <h2 className="mt-0.5 truncate text-sm font-bold text-slate-900">
                    {product.name}
                  </h2>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-base font-extrabold ${
                        isOutOfStock ? "text-slate-900" : "text-teal-800"
                      }`}
                    >
                      {formatPrice(product.price)}
                    </span>

                    <StockBadge stock={product.stock} />
                  </div>
                </div>
              </article>
            );
          })
        )}
      </section>

      {isModalOpen && (
        <ProductFormModal
          key={editingProduct?.id ?? "create"}
          product={editingProduct}
          onClose={closeModal}
        />
      )}

      <DeleteConfirmModal
        isOpen={Boolean(deletingProduct)}
        itemLabel="le produit"
        itemName={deletingProduct?.name ?? ""}
        onCancel={() => setDeletingProduct(null)}
        onConfirm={() => {
          // La logique de suppression Supabase sera branchée dans la phase backend
          setDeletingProduct(null);
        }}
      />
    </div>
  );
}
