"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  IdCard,
  Lock,
  User,
  X,
} from "lucide-react";

type AddSellerModalProps = {
  onClose: () => void;
};

export function AddSellerModal({ onClose }: AddSellerModalProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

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
    if (!fullName.trim() || !phone.trim() || !password.trim()) return;

    // La création réelle du compte vendeur Supabase sera branchée dans la phase backend
    onClose();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-seller-title"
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
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700">
              <IdCard className="h-4 w-4" />
            </span>
            <h2
              id="add-seller-title"
              className="text-base font-bold text-slate-900"
            >
              Nouveau Vendeur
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
          {/* Nom complet */}
          <div>
            <label
              htmlFor="seller-full-name"
              className="mb-1.5 block text-xs font-bold text-slate-800"
            >
              Nom complet
            </label>
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-3 transition focus-within:border-teal-700 focus-within:ring-2 focus-within:ring-teal-700/15">
              <User className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                id="seller-full-name"
                type="text"
                required
                autoFocus
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Ex: Paul Eboa"
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
              />
            </div>
          </div>

          {/* Numéro de téléphone */}
          <div>
            <label
              htmlFor="seller-phone"
              className="mb-1.5 block text-xs font-bold text-slate-800"
            >
              Numéro de téléphone
            </label>
            <div className="flex overflow-hidden rounded-xl border border-transparent bg-slate-100/80 transition focus-within:border-teal-700 focus-within:bg-white focus-within:ring-2 focus-within:ring-teal-700/15">
              <span className="flex shrink-0 items-center gap-1.5 border-r border-slate-200/80 bg-slate-100 px-3 py-3 text-sm font-bold text-teal-800 select-none">
                <span className="text-[11px] font-semibold text-slate-500">
                  CM
                </span>
                <span>+237</span>
              </span>
              <input
                id="seller-phone"
                type="tel"
                inputMode="numeric"
                required
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="6XX XX XX XX"
                className="w-full bg-transparent px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none"
              />
            </div>
            <p className="mt-1.5 text-[11px] text-slate-500">
              Format 9 chiffres (Orange ou MTN )
            </p>
          </div>

          {/* Mot de passe provisoire */}
          <div>
            <label
              htmlFor="seller-password"
              className="mb-1.5 block text-xs font-bold text-slate-800"
            >
              Mot de passe provisoire
            </label>
            <div className="flex items-center gap-2.5 rounded-xl border border-transparent bg-slate-100/80 px-3.5 py-3 transition focus-within:border-teal-700 focus-within:bg-white focus-within:ring-2 focus-within:ring-teal-700/15">
              <Lock className="h-4 w-4 shrink-0 text-slate-500" />
              <input
                id="seller-password"
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword
                    ? "Masquer le mot de passe"
                    : "Afficher le mot de passe"
                }
                className="flex shrink-0 cursor-pointer items-center justify-center text-slate-500 transition hover:text-slate-800"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Boutons Annuler / Créer le vendeur */}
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
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-teal-800 px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-teal-900"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Créer le vendeur</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
