"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { MenuIcon, CloseIcon, CartIcon, ChevronRight } from "@/components/icons";
import { models } from "@/lib/content";

const MENU_CATEGORIES = ["Current Models", "Contemporary Models", "Classic Icons"];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="bg-header-gradient absolute inset-x-0 top-0 z-50 mx-auto flex w-full items-center justify-between px-6 py-7 sm:px-12 sm:py-9">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="relative z-10 flex items-center gap-3 rounded-sm px-2 py-1 font-bug-monospace text-[12px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-white/20"
        >
          <MenuIcon className="h-5 w-5" />
          <span className="hidden sm:inline">Menu</span>
        </button>

        <a
          href="/"
          aria-label="BUGATTI Home"
          className="font-bug-display text-xl tracking-[0.12em] text-white sm:text-2xl"
        >
          BUGATTI
        </a>

        <a
          href="https://bugatti.store/"
          className="flex items-center gap-2 font-bug-monospace text-[12px] uppercase tracking-[0.2em] text-white transition-opacity hover:opacity-70"
        >
          <span className="hidden sm:inline">Store</span>
          <CartIcon className="h-5 w-5" />
        </a>
      </header>

      {/* Mega-menu dialog */}
      <div
        className={`fixed inset-0 z-[60] transition-opacity duration-300 ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
      >
        {/* red backdrop layer */}
        <div className="absolute inset-0 bg-[#1a0606]">
          <Image
            src="/images/card-chiron.jpg"
            alt=""
            fill
            className="object-cover opacity-40 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-red-950/60 to-black/80" />
        </div>

        {/* white panel */}
        <div
          className={`absolute inset-y-0 left-0 flex w-full max-w-[1040px] flex-col bg-white transition-transform duration-500 ease-out ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center px-6 pt-7 sm:px-10">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="rounded-sm p-2 text-black transition-colors hover:bg-black/10"
            >
              <CloseIcon className="h-6 w-6" />
            </button>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-6 overflow-y-auto overscroll-contain px-6 pb-12 sm:grid-cols-[260px_1fr] sm:px-10">
            <nav className="pt-6">
              <p className="font-bug-monospace text-[12px] uppercase tracking-[0.2em] text-black/50">
                Hyper Sports Cars
              </p>
              <ul className="mt-6 space-y-5">
                {MENU_CATEGORIES.map((cat, i) => (
                  <li key={cat}>
                    <button
                      type="button"
                      className={`flex items-center gap-2 font-bug-text text-xl transition-colors ${
                        i === 0 ? "text-black" : "text-black/40 hover:text-black"
                      }`}
                    >
                      {cat}
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col gap-4 pt-6">
              {models.slice(0, 4).map((m) => (
                <a
                  key={m.slug}
                  href={m.href}
                  className="group relative block aspect-[16/7] overflow-hidden rounded-sm bg-neutral-200"
                >
                  <Image
                    src={m.image}
                    alt={m.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-5 left-6 font-bug-display text-2xl text-white drop-shadow sm:text-3xl">
                    {m.name.toUpperCase()}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
