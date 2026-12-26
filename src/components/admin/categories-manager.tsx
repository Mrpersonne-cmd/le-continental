"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Pencil,
  PlusCircle,
  Search,
  Shapes,
  Trash2,
} from "lucide-react";
import { ProductFormModal } from "@/components/admin/add-product-modal";
import {
  CategoryFormModal,
  CategoryIcon,
  type CategoryIconKey,
  type EditableCategory,
} from "@/components/admin/category-form-modal";
import { DeleteConfirmModal } from "@/components/admin/delete-confirm-modal";

type CategoryProduct = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

type MockCategory = {
  id: string;
  name: string;
  description: string;
  productsCount: number;
  icon: CategoryIconKey;
  popularProducts: CategoryProduct[];
};

const MOCK_CATEGORIES: MockCategory[] = [
  {
    id: "robes-wax",
    name: "Robes & Wax",
    description: "Créations coutures, Kaba & robes de soirée",
    productsCount: 36,
    icon: "dress",
    popularProducts: [
      {
        id: "p1",
        name: "Robe Kaba Moderne Wax Africain",
        price: 28500,
        stock: 12,
      },
      {
        id: "p2",
        name: "Ensemble Jupe & Corsage Wax",
        price: 19000,
        stock: 0,
      },
      {
        id: "p3",
        name: "Robe Trapèze Imprimé Ndop",
        price: 32000,
        stock: 5,
      },
    ],
  },
  {
    id: "vetements-trad",
    name: "Vêtements Traditionnels",
    description: "Boubous d'apparat, Gandouras & broderies",
    productsCount: 42,
    icon: "trad",
    popularProducts: [
      {
        id: "p4",
        name: "Grand Boubou Brodé Prestige",
        price: 65000,
        stock: 7,
      },
    ],
  },
  {
    id: "chaussures",
    name: "Chaussures & Sandales",
    description: "Sandales cuir tanné artisanal & babouches",
    productsCount: 18,
    icon: "shoes",
    popularProducts: [
      {
        id: "p5",
        name: "Babouches Cuir Foumban",
        price: 14500,
        stock: 9,
      },
    ],
  },
  {
    id: "accessoires",
    name: "Accessoires & Bijoux",
    description: "Colliers perlés, bracelets & sacs à main",
    productsCount: 21,
    icon: "jewelry",
    popularProducts: [
      {
        id: "p6",
        name: "Collier Perlé Cauris Grassfields",
        price: 8500,
        stock: 15,
      },
    ],
  },
  {
    id: "tissus-pagnes",
    name: "Tissus & Pagnes",
    description: "Coupons 6 yards Wax Hollandais & Ndop",
    productsCount: 11,
    icon: "fabric",
    popularProducts: [
      {
        id: "p7",
        name: "Pagne Wax Hollandais (6 Yards)",
        price: 24000,
        stock: 20,
      },
    ],
  },
];

const priceFormatter = new Intl.NumberFormat("fr-FR");

function formatPrice(price: number) {
  return `${priceFormatter.format(price).replace(/\s/g, " ")} FCFA`;
}

export function CategoriesManager() {
  const [search, setSearch] = useState("");
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    MOCK_CATEGORIES.map((category) => category.id)
  );
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] =
    useState<EditableCategory | null>(null);
  const [addingProductCategoryId, setAddingProductCategoryId] = useState<
    string | null
  >(null);
  const [deletingCategory, setDeletingCategory] =
    useState<MockCategory | null>(null);

  function openCreateCategoryModal() {
    setEditingCategory(null);
    setIsCategoryModalOpen(true);
  }

  function openEditCategoryModal(category: MockCategory) {
    setEditingCategory({
      id: category.id,
      name: category.name,
      description: category.description,
      icon: category.icon,
    });
    setIsCategoryModalOpen(true);
  }

  function closeCategoryModal() {
    setIsCategoryModalOpen(false);
    setEditingCategory(null);
  }

  const totalProducts = useMemo(
    () =>
      MOCK_CATEGORIES.reduce(
        (sum, category) => sum + category.productsCount,
        0
      ),
    []
  );

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return MOCK_CATEGORIES;

    return MOCK_CATEGORIES.filter(
      (category) =>
        category.name.toLowerCase().includes(query) ||
        category.description.toLowerCase().includes(query) ||
        category.popularProducts.some((product) =>
          product.name.toLowerCase().includes(query)
        )
    );
  }, [search]);

  function toggleCategory(id: string) {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Carte résumé Inventaire Rayons + CTA */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-teal-700 uppercase">
              <Shapes className="h-3.5 w-3.5 shrink-0" />
              <span>Inventaire Rayons</span>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              <strong className="font-bold text-slate-900">
                {MOCK_CATEGORIES.length}
              </strong>{" "}
              catégories actives •{" "}
              <strong className="font-bold text-slate-900">
                {totalProducts}
              </strong>{" "}
              produits répertoriés
            </p>
          </div>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-teal-700">
            <BookOpen className="h-5 w-5" />
          </span>
        </div>

        <button
          type="button"
          onClick={openCreateCategoryModal}
          className="mt-3.5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-teal-800 px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-teal-900"
        >
          <PlusCircle className="h-4 w-4" />
          <span>Ajouter une catégorie</span>
        </button>
      </section>

      {/* Barre de recherche */}
      <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs transition focus-within:border-teal-700 focus-within:ring-2 focus-within:ring-teal-700/15">
        <Search className="h-4 w-4 shrink-0 text-slate-500" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Rechercher une catégorie..."
          className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
        />
      </div>

      {/* Liste des catégories */}
      <section className="flex flex-col gap-4">
        {filteredCategories.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-8 text-center text-sm text-slate-500 shadow-xs">
            Aucune catégorie ne correspond à votre recherche.
          </div>
        ) : (
          filteredCategories.map((category) => {
            const isExpanded = expandedIds.includes(category.id);

            return (
              <article
                key={category.id}
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs"
              >
                {/* En-tête de la carte catégorie */}
                <div className="flex items-center gap-3 p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-teal-700">
                    <CategoryIcon icon={category.icon} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <h2 className="truncate text-base font-bold text-slate-900">
                      {category.name}
                    </h2>
                    <span className="mt-1 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                      {category.productsCount} produits
                    </span>
                    <p className="mt-1 truncate text-xs text-slate-500">
                      {category.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEditCategoryModal(category)}
                      aria-label={`Modifier ${category.name}`}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-teal-700"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeletingCategory(category)}
                      aria-label={`Supprimer ${category.name}`}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-red-600 transition hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCategory(category.id)}
                      aria-expanded={isExpanded}
                      aria-label={
                        isExpanded
                          ? `Réduire ${category.name}`
                          : `Développer ${category.name}`
                      }
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-100"
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Section produits populaires du rayon */}
                {isExpanded && (
                  <div className="border-t border-slate-100 bg-slate-50/90 px-4 py-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-600">
                        Produits populaires du rayon
                      </span>
                      <Link
                        href="/admin/produits"
                        className="shrink-0 text-xs font-bold text-teal-700 hover:underline"
                      >
                        Voir les {category.productsCount} →
                      </Link>
                    </div>

                    <div className="mt-3 flex flex-col gap-2.5">
                      {category.popularProducts.map((product) => {
                        const isOutOfStock = product.stock === 0;

                        return (
                          <div
                            key={product.id}
                            className="flex items-center gap-3 rounded-xl border border-slate-200/70 bg-white p-2.5 shadow-2xs"
                          >
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gray-300 text-[11px] font-medium text-gray-500">
                              img
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-xs font-semibold text-slate-900">
                                {product.name}
                              </p>
                              <div className="mt-1 flex flex-wrap items-center gap-2">
                                <span className="text-sm font-extrabold text-teal-800">
                                  {formatPrice(product.price)}
                                </span>
                                {isOutOfStock ? (
                                  <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-[10px] font-semibold text-red-700">
                                    Stock: 0 Rupture
                                  </span>
                                ) : (
                                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                                    Stock: {product.stock}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setAddingProductCategoryId(category.id)}
                      className="mt-3 flex w-full cursor-pointer items-center justify-center py-1 text-xs font-bold text-teal-700 transition hover:text-teal-900 hover:underline"
                    >
                      + Ajouter un produit à ce rayon
                    </button>
                  </div>
                )}
              </article>
            );
          })
        )}
      </section>

      {isCategoryModalOpen && (
        <CategoryFormModal
          key={editingCategory?.id ?? "create"}
          category={editingCategory}
          onClose={closeCategoryModal}
        />
      )}

      {addingProductCategoryId && (
        <ProductFormModal
          key={addingProductCategoryId}
          defaultCategoryKey={addingProductCategoryId}
          onClose={() => setAddingProductCategoryId(null)}
        />
      )}

      <DeleteConfirmModal
        isOpen={Boolean(deletingCategory)}
        itemLabel="la catégorie"
        itemName={deletingCategory?.name ?? ""}
        onCancel={() => setDeletingCategory(null)}
        onConfirm={() => {
          // La logique de suppression Supabase sera branchée dans la phase backend
          setDeletingCategory(null);
        }}
      />
    </div>
  );
}
