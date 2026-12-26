"use client";

import { useEffect } from "react";
import { Trash2, X } from "lucide-react";

type DeleteConfirmModalProps = {
  isOpen: boolean;
  itemLabel: string;
  itemName: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export function DeleteConfirmModal({
  isOpen,
  itemLabel,
  itemName,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onCancel();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-confirm-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200 sm:hidden" />
        <div className="flex items-start justify-between gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <Trash2 className="h-5 w-5" />
          </span>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Fermer"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h2
          id="delete-confirm-title"
          className="mt-4 text-base font-bold text-slate-900"
        >
          Confirmer la suppression
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Voulez-vous vraiment supprimer {itemLabel}{" "}
          <span className="font-semibold text-slate-900">
            « {itemName} »
          </span>{" "}
          ?
        </p>

        <p className="mt-1 text-xs text-slate-500">
          Cette action est irréversible.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
          >
            Non
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="cursor-pointer rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-red-700"
          >
            Oui
          </button>
        </div>
      </div>
    </div>
  );
}
