"use client";

import { useEffect, useState } from "react";
import {
  Footprints,
  Gem,
  Layers,
  Pencil,
  Plus,
  Shirt,
  Sparkles,
  X,
} from "lucide-react";

export type CategoryIconKey = "dress" | "trad" | "shoes" | "jewelry" | "fabric";

export type EditableCategory = {
  id: string;
  name: string;
  description: string;
  icon: CategoryIconKey;
};

const ICON_OPTIONS: { key: CategoryIconKey; label: string }[] = [
  { key: "dress", label: "Robes & Wax" },
  { key: "trad", label: "Vêtements traditionnels" },
  { key: "shoes", label: "Chaussures" },
  { key: "jewelry", label: "Accessoires & Bijoux" },
  { key: "fabric", label: "Tissus & Pagnes" },
];

export function CategoryIcon({ icon }: { icon: CategoryIconKey }) {
  switch (icon) {
    case "dress":
      return <Sparkles className="h-5 w-5" />;
    case "trad":
      return <Shirt className="h-5 w-5" />;
    case "shoes":
      return <Footprints className="h-5 w-5" />;
    case "jewelry":
      return <Gem className="h-5 w-5" />;
    case "fabric":
      return <Layers className="h-5 w-5" />;
  }
}

type CategoryFormModalProps = {
  onClose: () => void;
  category?: EditableCategory | null;
};

export function CategoryFormModal({
  onClose,
  category = null,
}: CategoryFormModalProps) {
  const isEditing = Boolean(category);

  const [name, setName] = useState(category?.name ?? "");
  const [description, setDescription] = useState(category?.description ?? "");
  const [selectedIcon, setSelectedIcon] = useState<CategoryIconKey>(
    category?.icon ?? "fabric"
  );

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) return;

    // La logique Supabase (ajout / modification de catégorie) sera branchée dans la phase backend
    onClose();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="category-form-modal-title"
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
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-teal-700">
              {isEditing ? (
                <Pencil className="h-4 w-4" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
            </span>
            <h2
              id="category-form-modal-title"
              className="text-base font-bold text-slate-900"
            >
              {isEditing ? "Modifier la catégorie" : "Nouvelle catégorie"}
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
          {/* Nom de la catégorie */}
          <div>
            <label
              htmlFor="category-name"
              className="mb-1.5 block text-xs font-bold text-slate-800"
            >
              Nom de la catégorie <span className="text-red-500">*</span>
            </label>
            <input
              id="category-name"
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Ex: Soins & Cosmétiques Bio"
              autoFocus
              className="w-full rounded-xl border border-transparent bg-slate-100/80 px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-teal-700 focus:bg-white focus:ring-2 focus:ring-teal-700/15"
            />
          </div>

          {/* Description optionnelle */}
          <div>
            <label
              htmlFor="category-description"
              className="mb-1.5 block text-xs font-bold text-slate-800"
            >
              Description optionnelle
            </label>
            <textarea
              id="category-description"
              rows={3}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Courte note indicative sur les types d'articles..."
              className="w-full resize-none rounded-xl border border-transparent bg-slate-100/80 px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-teal-700 focus:bg-white focus:ring-2 focus:ring-teal-700/15"
            />
          </div>

          {/* Icône / Rayon représentatif (uniquement en création) */}
          {!isEditing && (
            <div>
              <span className="mb-2 block text-xs font-bold text-slate-800">
                Icône / Rayon représentatif
              </span>
              <div className="grid grid-cols-5 gap-2.5">
                {ICON_OPTIONS.map((option) => {
                  const isSelected = selectedIcon === option.key;

                  return (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => setSelectedIcon(option.key)}
                      aria-label={option.label}
                      aria-pressed={isSelected}
                      className={`flex cursor-pointer items-center justify-center rounded-xl py-3 transition ${
                        isSelected
                          ? "bg-teal-800 text-white shadow-xs"
                          : "bg-slate-100/90 text-slate-700 hover:bg-slate-200/80"
                      }`}
                    >
                      <CategoryIcon icon={option.key} />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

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
              {isEditing ? "Confirmer la modification" : "Ajouter la catégorie"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
