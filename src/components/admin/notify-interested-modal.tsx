"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Megaphone,
  MessageCircle,
  Send,
  Users,
  X,
} from "lucide-react";

const MAX_LENGTH = 250;

export type InterestedClient = {
  id: string;
  fullName: string;
  phone: string;
};

type NotifyInterestedTriggerProps = {
  productName: string;
  stock: number;
  clients: InterestedClient[];
};

function buildDefaultMessage(productName: string) {
  return `Bonne nouvelle ! "${productName}" est de nouveau disponible en stock sur Le Continental. Commandez vite avant épuisement !`;
}

function buildWhatsAppUrl(phone: string, text: string) {
  const digits = phone.replace(/\D/g, "");
  const fullNumber = digits.startsWith("237") ? digits : `237${digits}`;
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(text)}`;
}

export function NotifyInterestedTrigger({
  productName,
  stock,
  clients,
}: NotifyInterestedTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState(() =>
    buildDefaultMessage(productName)
  );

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

  function handleOpen() {
    setMessage(buildDefaultMessage(productName));
    setIsOpen(true);
  }

  function handleClose() {
    setIsOpen(false);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim()) return;

    // La création des notifications in-app dans Supabase sera branchée dans la phase backend
    setIsOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-teal-200 bg-teal-50 py-2.5 text-xs font-semibold text-teal-700 transition hover:bg-teal-100"
      >
        <Megaphone className="h-3.5 w-3.5" />
        <span>Notifier les intéressés ({clients.length})</span>
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="notify-interested-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={handleClose}
        >
          <div
            className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Poignée mobile */}
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200 sm:hidden" />

            {/* En-tête */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Megaphone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h2
                    id="notify-interested-title"
                    className="text-base font-bold text-slate-900"
                  >
                    Notifier les intéressés
                  </h2>
                  <p className="truncate text-xs font-semibold text-teal-700">
                    {productName}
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

            {/* Alerte si stock encore à 0 */}
            {stock === 0 && (
              <div className="mb-4 flex items-start justify-between gap-2.5 rounded-xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs text-amber-900">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <p className="leading-relaxed">
                    Stock encore à <strong>0</strong>. Pensez à réapprovisionner
                    avant d&apos;avertir les clients.
                  </p>
                </div>
                <Link
                  href="/admin/stock"
                  onClick={handleClose}
                  className="shrink-0 font-bold text-teal-800 hover:underline"
                >
                  Réappro →
                </Link>
              </div>
            )}

            {/* Formulaire notification interne */}
            <form onSubmit={handleSubmit}>
              <label
                htmlFor="restock-notification-message"
                className="mb-2 block text-xs font-bold text-slate-800"
              >
                Message de notification (in-app)
              </label>

              <textarea
                id="restock-notification-message"
                rows={3}
                maxLength={MAX_LENGTH}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className="w-full resize-none rounded-2xl border border-teal-700/70 bg-slate-50/70 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
              />

              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-teal-700">
                  <Users className="h-4 w-4" />
                  <span>
                    {clients.length}{" "}
                    {clients.length > 1
                      ? "clients intéressés"
                      : "client intéressé"}
                  </span>
                </span>
                <span className="text-slate-500">
                  {message.length} / {MAX_LENGTH}
                </span>
              </div>

              {/* Liste des clients intéressés + relance WhatsApp directe */}
              <div className="mt-4">
                <p className="mb-2 text-xs font-bold text-slate-800">
                  Clients en attente (ou relance WhatsApp directe)
                </p>
                <div className="flex max-h-40 flex-col gap-2 overflow-y-auto pr-1">
                  {clients.map((client) => (
                    <div
                      key={client.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-slate-900">
                          {client.fullName}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {client.phone}
                        </p>
                      </div>

                      <a
                        href={buildWhatsAppUrl(client.phone, message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-emerald-700"
                      >
                        <MessageCircle className="h-3 w-3" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  ))}
                </div>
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
                  <span>Notifier ({clients.length})</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
