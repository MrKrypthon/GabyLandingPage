"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems, site } from "@/content/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur transition-shadow duration-300 ${
        scrolled ? "border-black/5 shadow-sm" : "border-transparent"
      }`}
    >
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="#inicio" className="shrink-0" aria-label={site.nombre}>
          <Image
            src="/logo/ga-logo-horizontal.svg"
            alt={site.nombre}
            width={160}
            height={64}
            priority
            className="h-10 w-auto"
          />
        </Link>

        <ul className="hidden items-center gap-8 text-sm font-bold uppercase tracking-wide text-ink lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="transition-colors hover:text-coral">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="#contacto"
          className="hidden rounded-full bg-coral px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-coral-dark lg:inline-flex"
        >
          Contáctame
        </Link>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink lg:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menú</span>
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open ? (
        <ul className="flex flex-col gap-1 border-t border-black/5 bg-white px-6 py-4 text-sm font-bold uppercase tracking-wide text-ink lg:hidden">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-lg px-2 py-3 transition-colors hover:text-coral"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="#contacto"
              className="mt-2 block rounded-full bg-coral px-5 py-3 text-center text-white"
              onClick={() => setOpen(false)}
            >
              Contáctame
            </Link>
          </li>
        </ul>
      ) : null}
    </header>
  );
}
