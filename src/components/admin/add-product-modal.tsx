"use client";

import { useEffect, useState } from "react";
import {
  ChevronDown,
  ImagePlus,
  Minus,
  Plus,
  PlusCircle,
  SquarePen,
  X,
} from "lucide-react";
import { LOW_STOCK_THRESHOLD } from "@/lib/constant";

export const PRODUCT_CATEGORY_OPTIONS = [
  { key: "robes-wax", label: "Robes & Wax" },
  { key: "vetements-trad", label: "Vêtements Trad." },
  { key: "chaussures", label: "Chaussures & Maroquinerie" },
  { key: "tissus-pagnes", label: "Tissus & Pagnes" },
  { key: "accessoires", label: "Accessoires" },
];

export type EditableProduct = {
  id: string;
  name: string;
  categoryKey: string;
  price: number;
  stock: number;
};

type ProductFormModalProps = {
  onClose: () => void;
  product?: EditableProduct | null;
  defaultCategoryKey?: string;
};

export function ProductFormModal({
  onClose,
  product = null,
  defaultCategoryKey = "robes-wax",
}: ProductFormModalProps) {
  const isEditing = Boolean(product);

  const [imageName, setImageName] = useState<string | null>(null);
  const [name, setName] = useState(product?.name ?? "");
  const [categoryKey, setCategoryKey] = useState(
    product?.categoryKey ?? defaultCategoryKey
  );
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [stock, setStock] = useState(product?.stock ?? 10);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setImageName(file ? file.name : null);
  }

  function handleStockInput(value: string) {
    const parsed = Number.parseInt(value, 10);
    setStock(Number.isNaN(parsed) ? 0 : Math.max(0, parsed));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !price.trim()) return;

    // La logique Supabase + Cloudinary (ajout / modification) sera branchée dans la phase backend
    onClose();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-form-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Poignée mobile */}
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200 sm:hidden" />

        {/* En-tête */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {isEditing ? (
              <SquarePen className="h-5 w-5 shrink-0 text-teal-700" />
            ) : (
              <PlusCircle className="h-5 w-5 shrink-0 text-teal-700" />
            )}
            <h2
              id="product-form-modal-title"
              className="text-base font-bold text-slate-900"
            >
              {isEditing ? "Modifier le produit" : "Ajouter un produit"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
          {/* Photo du produit */}
          <div>
            <span className="mb-2 block text-xs font-bold text-slate-800">
              Photo du produit
            </span>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-100/70 px-4 py-6 text-center transition hover:border-teal-600/50 hover:bg-slate-100">
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileChange}
                className="sr-only"
              />
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-100/80 text-teal-700">
                <ImagePlus className="h-5 w-5" />
              </span>
              <span className="mt-2.5 text-sm font-bold text-slate-900">
                {imageName ?? "Téléverser une image"}
              </span>
              <span className="mt-1 text-[11px] text-slate-500">
                PNG, JPG jusqu&apos;à 5 Mo • Cadrage 1:1 conseillé
              </span>
            </label>
          </div>

          {/* Nom du produit */}
          <div>
            <label
              htmlFor="product-name"
              className="mb-1.5 block text-xs font-bold text-slate-800"
            >
              Nom du produit <span className="text-red-500">*</span>
            </label>
            <input
              id="product-name"
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Ex: Robe Courte Wax Soleil d'Afrique"
              className="w-full rounded-xl border border-transparent bg-slate-100/80 px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-teal-700 focus:bg-white focus:ring-2 focus:ring-teal-700/15"
            />
          </div>

          {/* Catégorie */}
          <div>
            <label
              htmlFor="product-category"
              className="mb-1.5 block text-xs font-bold text-slate-800"
            >
              Catégorie <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select
                id="product-category"
                value={categoryKey}
                onChange={(event) => setCategoryKey(event.target.value)}
                className="w-full cursor-pointer appearance-none rounded-xl border border-transparent bg-slate-100/80 px-3.5 py-3 pr-10 text-sm font-medium text-slate-900 outline-none transition focus:border-teal-700 focus:bg-white focus:ring-2 focus:ring-teal-700/15"
              >
                {PRODUCT_CATEGORY_OPTIONS.map((item) => (
                  <option key={item.key} value={item.key}>
                    {item.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            </div>
          </div>

          {/* Prix unitaire */}
          <div>
            <label
              htmlFor="product-price"
              className="mb-1.5 block text-xs font-bold text-slate-800"
            >
              Prix unitaire (FCFA) <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-transparent bg-slate-100/80 px-3.5 py-3 transition focus-within:border-teal-700 focus-within:bg-white focus-within:ring-2 focus-within:ring-teal-700/15">
              <input
                id="product-price"
                type="number"
                min={0}
                required
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                placeholder="25000"
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
              />
              <span className="shrink-0 text-xs font-extrabold text-teal-800">
                FCFA
              </span>
            </div>
          </div>

          {/* Quantité en stock disponible */}
          <div>
            <label
              htmlFor="product-stock"
              className="mb-1.5 block text-xs font-bold text-slate-800"
            >
              Quantité en stock disponible
            </label>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setStock((prev) => Math.max(0, prev - 1))}
                aria-label="Diminuer la quantité"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition hover:bg-slate-200"
              >
                <Minus className="h-4 w-4" />
              </button>

              <input
                id="product-stock"
                type="number"
                min={0}
                value={stock}
                onChange={(event) => handleStockInput(event.target.value)}
                className="h-11 w-full rounded-xl border border-transparent bg-slate-100/80 text-center text-base font-bold text-slate-900 outline-none transition focus:border-teal-700 focus:bg-white focus:ring-2 focus:ring-teal-700/15"
              />

              <button
                type="button"
                onClick={() => setStock((prev) => prev + 1)}
                aria-label="Augmenter la quantité"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition hover:bg-slate-200"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-slate-500">
              <span>0 = Déclenche le badge Rupture</span>
              <span>≤ {LOW_STOCK_THRESHOLD} = Alerte stock critique</span>
            </div>
          </div>

          {/* Boutons Annuler / Confirmer */}
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-1 cursor-pointer rounded-xl bg-teal-800 px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-teal-900"
            >
              {isEditing
                ? "Confirmer la modification"
                : "Enregistrer le produit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
