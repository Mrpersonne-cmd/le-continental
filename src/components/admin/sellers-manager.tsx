"use client";

import { useMemo, useState } from "react";
import { Phone, Search, Trash2, UserPlus } from "lucide-react";
import { AddSellerModal } from "@/components/admin/add-seller-modal";
import { DeleteConfirmModal } from "@/components/admin/delete-confirm-modal";

type AvatarVariant = "dark-teal" | "deep-teal" | "mint" | "light-mint";

type MockSeller = {
  id: string;
  initials: string;
  fullName: string;
  phone: string;
  isActive: boolean;
  avatarVariant: AvatarVariant;
};

const MOCK_SELLERS: MockSeller[] = [
  {
    id: "1",
    initials: "AM",
    fullName: "Armand Mbida",
    phone: "+237 699 12 34 56",
    isActive: true,
    avatarVariant: "dark-teal",
  },
  {
    id: "2",
    initials: "CN",
    fullName: "Christine Ndombe",
    phone: "+237 677 45 89 20",
    isActive: true,
    avatarVariant: "deep-teal",
  },
  {
    id: "3",
    initials: "SM",
    fullName: "Samuel Eto'o Manga",
    phone: "+237 695 33 21 14",
    isActive: true,
    avatarVariant: "mint",
  },
  {
    id: "4",
    initials: "DM",
    fullName: "Diane Mvondo",
    phone: "+237 651 88 02 44",
    isActive: true,
    avatarVariant: "light-mint",
  },
];

const AVATAR_STYLES: Record<AvatarVariant, string> = {
  "dark-teal": "bg-teal-700 text-white",
  "deep-teal": "bg-teal-800 text-white",
  mint: "bg-teal-300/80 text-slate-900",
  "light-mint": "bg-teal-200/90 text-slate-900",
};

export function SellersManager() {
  const [search, setSearch] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [deletingSeller, setDeletingSeller] = useState<MockSeller | null>(null);
  const activeCount = MOCK_SELLERS.filter((seller) => seller.isActive).length;

  const filteredSellers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return MOCK_SELLERS;

    const compactQuery = query.replace(/\s+/g, "");

    return MOCK_SELLERS.filter((seller) => {
      const normalizedPhone = seller.phone.replace(/\s+/g, "").toLowerCase();
      return (
        seller.fullName.toLowerCase().includes(query) ||
        normalizedPhone.includes(compactQuery)
      );
    });
  }, [search]);

  return (
    <div className="flex flex-col gap-4">
      {/* Ligne compteur actifs + bouton Ajouter */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-bold text-teal-800">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-teal-800" />
          <span>
            {activeCount} {activeCount > 1 ? "vendeurs actifs" : "vendeur actif"}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-teal-800 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-teal-900"
        >
          <UserPlus className="h-4 w-4" />
          <span>Ajouter un vendeur</span>
        </button>
      </div>

      {/* Barre de recherche */}
      <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs transition focus-within:border-teal-700 focus-within:ring-2 focus-within:ring-teal-700/15">
        <Search className="h-4 w-4 shrink-0 text-slate-500" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Rechercher un vendeur par nom ou téléphone..."
          className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
        />
      </div>

      {/* Liste des vendeurs enregistrés */}
      <section className="flex flex-col gap-3.5">
        <h2 className="text-lg font-bold tracking-tight text-slate-900">
          Vendeurs enregistrés
        </h2>

        <div className="flex flex-col gap-3.5">
          {filteredSellers.length === 0 ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white p-8 text-center text-sm text-slate-500 shadow-xs">
              Aucun vendeur ne correspond à votre recherche.
            </div>
          ) : (
            filteredSellers.map((seller) => (
              <article
                key={seller.id}
                className="flex items-center justify-between gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  {/* Avatar initiales */}
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${AVATAR_STYLES[seller.avatarVariant]}`}
                  >
                    {seller.initials}
                  </span>

                  {/* Nom, statut et téléphone */}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate text-sm font-bold text-slate-900">
                        {seller.fullName}
                      </h3>
                      {seller.isActive && (
                        <span className="rounded-full bg-emerald-100/80 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                          Actif
                        </span>
                      )}
                    </div>

                    <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-teal-800">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-teal-700" />
                      <span>{seller.phone}</span>
                    </p>
                  </div>
                </div>

                {/* Supprimer */}
                <button
                  type="button"
                  onClick={() => setDeletingSeller(seller)}
                  aria-label={`Supprimer ${seller.fullName}`}
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-red-600 transition hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </article>
            ))
          )}
        </div>
      </section>

      {isAddModalOpen && (
        <AddSellerModal onClose={() => setIsAddModalOpen(false)} />
      )}

      <DeleteConfirmModal
        isOpen={Boolean(deletingSeller)}
        itemLabel="le vendeur"
        itemName={deletingSeller?.fullName ?? ""}
        onCancel={() => setDeletingSeller(null)}
        onConfirm={() => {
          // La logique de suppression Supabase sera branchée dans la phase backend
          setDeletingSeller(null);
        }}
      />
    </div>
  );
}
