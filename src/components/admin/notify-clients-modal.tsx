"use client";

import { useEffect, useState } from "react";
import { ChevronRight, Megaphone, Send, Users, X } from "lucide-react";

const MAX_LENGTH = 250;

export function NotifyClientsTrigger({
  clientsCount = 342,
}: {
  clientsCount?: number;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  function handleClose() {
    setIsOpen(false);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim()) return;

    // La logique d'envoi sera branchée dans la phase backend
    setMessage("");
    setIsOpen(false);
  }

  return (
    <>
      {/* 6e module pleine largeur : Notifier tous les clients */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 text-left shadow-xs transition hover:border-teal-600/40"
      >
        <div className="flex items-center gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-100 bg-teal-50 text-teal-700">
            <Megaphone className="h-5 w-5" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-slate-900">
                Notifier tous les clients
              </span>
              <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[11px] font-semibold text-teal-800">
                Diffusion
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Diffusion push &amp; SMS • {clientsCount} clients
            </p>
          </div>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
      </button>

      {/* Popup / Bottom sheet */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="notify-clients-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={handleClose}
        >
          <div
            className="w-full max-w-md rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Poignée mobile */}
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200 sm:hidden" />

            {/* En-tête du popup */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Megaphone className="h-5 w-5" />
                </span>
                <div>
                  <h2
                    id="notify-clients-title"
                    className="text-base font-bold text-slate-900"
                  >
                    Notifier tous les clients
                  </h2>
                  <p className="text-xs font-semibold text-teal-700">
                    Diffusion générale
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Fermer"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="my-4 border-t border-slate-100" />

            <p className="text-sm leading-relaxed text-slate-600">
              Envoyez une notification directe sur l&apos;application mobile à
              l&apos;ensemble de vos clients.
            </p>

            {/* Formulaire */}
            <form onSubmit={handleSubmit} className="mt-4">
              <label
                htmlFor="broadcast-message"
                className="mb-2 block text-xs font-bold text-slate-800"
              >
                Contenu du message
              </label>

              <textarea
                id="broadcast-message"
                rows={4}
                maxLength={MAX_LENGTH}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Rédigez votre message ici (ex: Nouvelle arrivage de tissus Wax disponible ! Offre spéciale ce weekend...)..."
                autoFocus
                className="w-full resize-none rounded-2xl border border-teal-700/70 bg-slate-50/70 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
              />

              <div className="mt-2.5 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-teal-700">
                  <Users className="h-4 w-4" />
                  <span>{clientsCount} clients destinataires</span>
                </span>
                <span className="text-slate-500">
                  {message.length} / {MAX_LENGTH}
                </span>
              </div>

              {/* Boutons d'action */}
              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="cursor-pointer rounded-xl bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={!message.trim()}
                  className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-teal-800 px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-teal-900 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>Envoyer la notification</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
