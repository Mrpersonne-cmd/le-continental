"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Eye, EyeOff } from "lucide-react";
import { loginAction, type LoginState } from "@/actions/auth";

const initialState: LoginState = {};

export default function ConnexionPage() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState
  );
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex min-h-screen flex-col items-center justify-between bg-[#F7F9FA] px-4 py-8">
      <div className="w-full max-w-sm">
        {/* Emplacement du logo (cercle gris prêt à recevoir votre image) */}
        <div className="flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-gray-300 shadow-sm">
            {/* Remplacez ce bloc par votre <Image src="/logo.png" alt="Le Continental" width={64} height={64} className="h-full w-full object-cover" /> */}
          </div>
        </div>

        {/* Titre et sous-titre */}
        <div className="mt-5 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
            Bienvenue sur Le Continental
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
            Votre boutique de prêt-à-porter, chaussures &amp; accessoires
          </p>
        </div>

        {/* Onglets Se connecter / Créer un compte */}
        <div className="mt-6 grid grid-cols-2 rounded-xl bg-[#EEF2F5] p-1">
          <span className="flex items-center justify-center rounded-lg bg-[#0D7369] py-2.5 text-sm font-semibold text-white shadow-xs">
            Se connecter
          </span>
          <Link
            href="/inscription"
            className="flex items-center justify-center rounded-lg py-2.5 text-sm font-medium text-[#475569] transition hover:text-[#0F172A]"
          >
            Créer un compte
          </Link>
        </div>

        {/* Carte du formulaire */}
        <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.05)]">
          <form action={formAction} className="space-y-4">
            {/* Numéro de téléphone */}
            <div>
              <label
                htmlFor="phone"
                className="mb-1.5 block text-sm font-semibold text-[#334155]"
              >
                Numéro de téléphone
              </label>
              <div className="flex overflow-hidden rounded-xl border border-[#CBD5E1] bg-white transition focus-within:border-[#0D7369] focus-within:ring-2 focus-within:ring-[#0D7369]/20">
                <span className="flex shrink-0 items-center gap-1.5 border-r border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2.5 text-sm font-medium text-[#334155] select-none">
                  <span className="text-xs font-semibold text-[#64748B]">
                    CM
                  </span>
                  <span>+237</span>
                </span>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  placeholder="6XX XX XX XX"
                  required
                  className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] outline-none"
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-[#334155]"
                >
                  Mot de passe
                </label>
                <Link
                  href="/mot-de-passe-oublie"
                  className="text-xs font-medium text-[#0D7369] hover:underline"
                >
                  Mot de passe oublié ?
                </Link>
              </div>
              <div className="flex overflow-hidden rounded-xl border border-[#CBD5E1] bg-white transition focus-within:border-[#0D7369] focus-within:ring-2 focus-within:ring-[#0D7369]/20">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  required
                  className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword
                      ? "Masquer le mot de passe"
                      : "Afficher le mot de passe"
                  }
                  className="flex shrink-0 items-center justify-center border-l border-[#CBD5E1] px-3.5 text-[#64748B] transition hover:text-[#0F172A]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Se souvenir de moi */}
            <label className="flex cursor-pointer items-center gap-2.5 select-none">
              <input
                type="checkbox"
                name="remember"
                defaultChecked
                className="h-4 w-4 cursor-pointer rounded border-[#CBD5E1] accent-[#0D7369]"
              />
              <span className="text-sm text-[#475569]">
                Se souvenir de moi
              </span>
            </label>

            {/* Message d'erreur */}
            {state?.error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                {state.error}
              </div>
            )}

            {/* Bouton Se connecter */}
            <button
              type="submit"
              disabled={isPending}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D7369] px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0A5E56] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>{isPending ? "Connexion..." : "Se connecter"}</span>
              {!isPending && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-[#64748B]">
            Pas encore de compte ?{" "}
            <Link
              href="/inscription"
              className="font-semibold text-[#0D7369] hover:underline"
            >
              Créer un compte
            </Link>
          </p>
        </div>
      </div>

      {/* Pied de page */}
      <footer className="mt-10 flex flex-col items-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D7369] hover:underline"
        >
          <span>Continuer en tant qu&apos;invité</span>
          <ArrowRight className="h-4 w-4" />
        </Link>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#EEF2F5]/80 px-4 py-2 text-xs font-medium text-[#64748B]">
          <BadgeCheck className="h-4 w-4 text-[#0D7369]" />
          <span>Mode &amp; accessoires à portée de main</span>
        </div>
      </footer>
    </div>
  );
}
