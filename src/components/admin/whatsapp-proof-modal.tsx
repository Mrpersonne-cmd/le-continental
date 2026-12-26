"use client";

import { useEffect } from "react";
import {
  BadgeCheck,
  CheckCheck,
  CheckCircle2,
  Paperclip,
  X,
} from "lucide-react";

export type WhatsAppProofOrder = {
  clientName: string;
  seller: string;
  itemName: string;
  indicativeTotal: number;
  realPrice: number;
  proofImageUrl?: string | null;
};

type WhatsAppProofModalProps = {
  order: WhatsAppProofOrder | null;
  onClose: () => void;
};

const priceFormatter = new Intl.NumberFormat("fr-FR");

function formatPrice(price: number) {
  return `${priceFormatter.format(price).replace(/\s/g, " ")} FCFA`;
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
}

export function WhatsAppProofModal({
  order,
  onClose,
}: WhatsAppProofModalProps) {
  useEffect(() => {
    if (!order) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [order, onClose]);

  if (!order) return null;

  const indicativeFormatted = formatPrice(order.indicativeTotal);
  const realFormatted = formatPrice(order.realPrice);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-proof-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-slate-200 sm:hidden" />

        {/* En-tête */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Paperclip className="h-5 w-5 shrink-0 text-teal-700" />
            <h2
              id="whatsapp-proof-title"
              className="text-base font-bold text-slate-900"
            >
              Preuve de négociation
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

        <div className="p-5">
          {/* Client / Vendeur */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              Client:{" "}
              <strong className="font-semibold text-slate-800">
                {order.clientName}
              </strong>
            </span>
            <span>
              Vendeur:{" "}
              <strong className="font-semibold text-slate-800">
                {order.seller}
              </strong>
            </span>
          </div>

          {/* Zone capture WhatsApp (image réelle Cloudinary plus tard, aperçu maquette par défaut) */}
          {order.proofImageUrl ? (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={order.proofImageUrl}
                alt={`Preuve WhatsApp pour ${order.clientName}`}
                className="max-h-105 w-full object-contain"
              />
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl bg-[#0B141A] shadow-md">
              {/* Barre supérieure WhatsApp */}
              <div className="flex items-center justify-between gap-3 bg-[#1F2C34] px-4 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-extrabold text-white">
                    {getInitials(order.clientName)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-white">
                      {order.clientName}
                    </p>
                    <p className="truncate text-[11px] text-slate-400">
                      WhatsApp Chat · Négociation conclue
                    </p>
                  </div>
                </div>
                <BadgeCheck className="h-5 w-5 shrink-0 text-slate-400" />
              </div>

              {/* Conversation */}
              <div className="flex flex-col gap-3 p-4">
                <span className="mx-auto rounded-lg bg-[#1F2C34] px-3 py-1 text-[10px] font-semibold tracking-wide text-slate-400 uppercase">
                  Aujourd&apos;hui
                </span>

                {/* Message client 1 */}
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#1F2C34] px-3.5 py-2.5">
                  <p className="text-xs font-bold text-teal-400">
                    {order.itemName}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-100">
                    Bonjour Le Continental, quel est votre dernier prix pour cet
                    article ?
                  </p>
                  <p className="mt-1 text-right text-[10px] text-slate-400">
                    13:12
                  </p>
                </div>

                {/* Réponse vendeur */}
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#005C4B] px-3.5 py-2.5">
                  <p className="text-xs leading-relaxed text-emerald-50">
                    Bonjour ! Le prix catalogue est de {indicativeFormatted}.
                    Comme vous commandez aujourd&apos;hui, je peux vous accorder
                    le tarif préférentiel à{" "}
                    <span className="font-bold text-white underline">
                      {realFormatted}
                    </span>{" "}
                    livré.
                  </p>
                  <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-emerald-200/80">
                    <span>13:18</span>
                    <CheckCheck className="h-3.5 w-3.5 text-sky-400" />
                  </div>
                </div>

                {/* Confirmation client */}
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#1F2C34] px-3.5 py-2.5">
                  <p className="text-xs leading-relaxed text-slate-100">
                    Parfait ! D&apos;accord pour{" "}
                    <span className="font-bold text-emerald-400">
                      {realFormatted}
                    </span>
                    . Vous pouvez enregistrer ma commande pour Yaoundé.
                  </p>
                  <p className="mt-1 text-right text-[10px] text-slate-400">
                    13:22
                  </p>
                </div>

                {/* Badge accord validé */}
                <div className="mx-auto mt-1 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3.5 py-1.5 text-[11px] font-semibold text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>Accord validé · Pièce justificative conforme</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
