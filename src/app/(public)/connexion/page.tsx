"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "@/actions/auth";

const initialState: LoginState = {};

export default function ConnexionPage() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState
  );

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <form action={formAction} className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold text-center">Connexion</h1>

        {state?.error && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded border border-red-200">
            {state.error}
          </div>
        )}

        <div>
          <label htmlFor="phone" className="block text-sm mb-1">
            Numéro de téléphone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="6XXXXXXXX"
            required
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm mb-1">
            Mot de passe
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-teal-700 text-white py-2 rounded disabled:opacity-50"
        >
          {isPending ? "Connexion..." : "Se connecter"}
        </button>
      </form>
    </main>
  );
}