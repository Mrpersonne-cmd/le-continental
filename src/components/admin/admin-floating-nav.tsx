"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Shapes,
  ShoppingCart,
  Tag,
  Users,
  Warehouse,
  X,
  type LucideIcon,
} from "lucide-react";

type AdminNavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  iconBg: string;
  exact?: boolean;
};

type Position = {
  x: number;
  y: number;
};

const BUTTON_SIZE = 56; // h-14 w-14
const EDGE_MARGIN = 12;
const DRAG_THRESHOLD = 6;

const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  {
    href: "/admin",
    label: "Tableau de bord",
    icon: LayoutGrid,
    iconBg: "bg-teal-50 text-teal-700",
    exact: true,
  },
  {
    href: "/admin/produits",
    label: "Produits",
    icon: Tag,
    iconBg: "bg-teal-50 text-teal-700",
  },
  {
    href: "/admin/categories",
    label: "Catégories",
    icon: Shapes,
    iconBg: "bg-indigo-50 text-indigo-600",
  },
  {
    href: "/admin/commandes",
    label: "Commandes",
    icon: ShoppingCart,
    iconBg: "bg-emerald-50 text-emerald-600",
  },
  {
    href: "/admin/stock",
    label: "Stock",
    icon: Warehouse,
    iconBg: "bg-amber-50 text-amber-700",
  },
  {
    href: "/admin/vendeurs",
    label: "Vendeurs",
    icon: Users,
    iconBg: "bg-teal-50 text-teal-700",
  },
];

function isItemActive(pathname: string, item: AdminNavItem) {
  return item.exact ? pathname === item.href : pathname.startsWith(item.href);
}

function clampPosition(x: number, y: number): Position {
  const maxX = Math.max(EDGE_MARGIN, window.innerWidth - BUTTON_SIZE - EDGE_MARGIN);
  const maxY = Math.max(EDGE_MARGIN, window.innerHeight - BUTTON_SIZE - EDGE_MARGIN);

  return {
    x: Math.min(Math.max(x, EDGE_MARGIN), maxX),
    y: Math.min(Math.max(y, EDGE_MARGIN), maxY),
  };
}

export function AdminFloatingNav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState<Position | null>(null);
  const [menuPlacement, setMenuPlacement] = useState<{
    vertical: "up" | "down";
    horizontal: "left" | "right";
  }>({ vertical: "up", horizontal: "right" });

  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const dragRef = useRef<{
    pointerId: number;
    startPointerX: number;
    startPointerY: number;
    startX: number;
    startY: number;
    moved: boolean;
  } | null>(null);

  const currentItem =
    ADMIN_NAV_ITEMS.find((item) => isItemActive(pathname, item)) ??
    ADMIN_NAV_ITEMS[0];
  const CurrentIcon = currentItem.icon;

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

  useEffect(() => {
    if (!isDragging) return;

    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const prevTouchAction = document.body.style.touchAction;
    const prevUserSelect = document.body.style.userSelect;
    const prevOverscroll = document.documentElement.style.overscrollBehavior;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.body.style.touchAction = "none";
    document.body.style.userSelect = "none";
    document.documentElement.style.overscrollBehavior = "none";

    function preventTouchScroll(event: TouchEvent) {
      event.preventDefault();
    }

    document.addEventListener("touchmove", preventTouchScroll, {
      passive: false,
    });

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      document.body.style.touchAction = prevTouchAction;
      document.body.style.userSelect = prevUserSelect;
      document.documentElement.style.overscrollBehavior = prevOverscroll;
      document.removeEventListener("touchmove", preventTouchScroll);
    };
  }, [isDragging]);

  useEffect(() => {
    function handleResize() {
      setPosition((prev) => (prev ? clampPosition(prev.x, prev.y) : null));
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  function updatePlacementFromButton() {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    setMenuPlacement({
      vertical: centerY >= window.innerHeight / 2 ? "up" : "down",
      horizontal: centerX >= window.innerWidth / 2 ? "right" : "left",
    });
  }

  function handlePointerDown(event: React.PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 && event.pointerType === "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.setPointerCapture(event.pointerId);

    dragRef.current = {
      pointerId: event.pointerId,
      startPointerX: event.clientX,
      startPointerY: event.clientY,
      startX: rect.left,
      startY: rect.top,
      moved: false,
    };
  }

  function handlePointerMove(event: React.PointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const dx = event.clientX - drag.startPointerX;
    const dy = event.clientY - drag.startPointerY;

    if (!drag.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD) {
      return;
    }

    if (!drag.moved) {
      drag.moved = true;
      setIsDragging(true);
      setIsOpen(false);
    }

    if (drag.moved) {
      event.preventDefault();
    }

    setPosition(clampPosition(drag.startX + dx, drag.startY + dy));
  }

  function handlePointerEnd(event: React.PointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const wasDragged = drag.moved;
    dragRef.current = null;
    setIsDragging(false);

    if (!wasDragged) {
      updatePlacementFromButton();
      setIsOpen((prev) => !prev);
    }
  }

  const menuPositionClass = `${
    menuPlacement.vertical === "up" ? "bottom-full mb-3" : "top-full mt-3"
  } ${menuPlacement.horizontal === "right" ? "right-0" : "left-0"}`;

  const floatingWrapperStyle: React.CSSProperties | undefined = position
    ? { left: position.x, top: position.y }
    : undefined;

  return (
    <>
      {/* Bouclier invisible pendant le déplacement pour figer toute interaction sur la page */}
      {isDragging && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-30 cursor-grabbing touch-none select-none"
        />
      )}

      {/* Voile d'arrière-plan flouté quand le menu flottant est ouvert */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/25 backdrop-blur-xs"
        />
      )}

      {/* Position par défaut alignée sur max-w-lg, ou libre dès que l'admin déplace le bouton */}
      <div
        className={
          position
            ? "fixed z-40"
            : "pointer-events-none fixed inset-x-0 bottom-5 z-40"
        }
        style={floatingWrapperStyle}
      >
        <div
          className={
            position
              ? "relative"
              : "mx-auto flex max-w-lg justify-end px-4"
          }
        >
          <div className="relative">
            {/* Menu flottant avec toutes les pages Admin */}
            {isOpen && (
              <nav
                aria-label="Navigation rapide Admin"
                className={`pointer-events-auto absolute ${menuPositionClass} w-64 rounded-3xl border border-slate-200/80 bg-white/95 p-2.5 shadow-2xl backdrop-blur-md`}
              >
                <p className="px-3 pb-2 pt-1 text-[11px] font-bold tracking-wide text-slate-400 uppercase">
                  Navigation Admin
                </p>

                <div className="flex flex-col gap-1">
                  {ADMIN_NAV_ITEMS.map((item) => {
                    const active = isItemActive(pathname, item);
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center justify-between gap-3 rounded-2xl px-2.5 py-2 text-sm font-semibold transition ${
                          active
                            ? "bg-teal-800 text-white shadow-xs"
                            : "text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                              active ? "bg-white/15 text-white" : item.iconBg
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span>{item.label}</span>
                        </span>

                        {active && (
                          <span className="h-2 w-2 shrink-0 rounded-full bg-teal-300" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </nav>
            )}

            {/* Bouton flottant déplaçable affichant l'icône de la page actuelle */}
            <button
              ref={buttonRef}
              type="button"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              aria-expanded={isOpen}
              aria-label={
                isOpen
                  ? "Fermer le menu de navigation"
                  : `Ouvrir le menu de navigation (${currentItem.label})`
              }
              title={`${currentItem.label} — cliquer pour ouvrir, glisser pour déplacer`}
              className={`pointer-events-auto flex h-14 w-14 touch-none select-none items-center justify-center rounded-full bg-teal-800 text-white shadow-lg shadow-teal-900/25 ring-4 ring-white transition-transform duration-150 ${
                isDragging
                  ? "scale-105 cursor-grabbing bg-teal-900 shadow-2xl"
                  : "cursor-grab hover:scale-105 hover:bg-teal-900 active:scale-95"
              }`}
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <CurrentIcon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
