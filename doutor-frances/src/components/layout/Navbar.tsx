"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

const links = [
  { name: "Início", href: "/" },
  { name: "Cursos", href: "/#escolha-seu-curso" },
  { name: "Método DrF", href: "/#metodo" },
  { name: "Materiais", href: "/materiais" },
  { name: "Loja", href: "/loja" },
  { name: "Teste de nível", href: "/#teste-de-nivel" },
  { name: "Blog", href: "/blog" },
  { name: "Contato", href: "/contato" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ivory">

      <div className="max-w-[1600px] mx-auto px-5 lg:px-10">

        <div className="flex items-center justify-between h-18 lg:h-20 border-b border-navy">

          <Link
            href="/"
            className="font-display text-3xl lg:text-4xl font-bold tracking-tight whitespace-nowrap"
          >
        <span className="relative inline-block h-[60px] w-[108px] shrink-0 overflow-hidden rounded-sm bg-white align-middle">
          <Image
            src="/images/logo/drf.webp"
            alt="Doutor Francês — Início"
            width={1254}
            height={1254}
            unoptimized
            className="absolute left-1/2 top-1/2 h-auto w-[146px] max-w-none -translate-x-1/2 -translate-y-1/2"
          />
        </span>
            <span
              data-drf-wordmark
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 whitespace-nowrap min-[1150px]:static min-[1150px]:ml-2 min-[1150px]:inline-flex min-[1150px]:translate-x-0 min-[1150px]:translate-y-0"
            >
              <span className="font-display text-[clamp(1rem,4.6vw,2.65rem)] font-bold leading-none tracking-[0.045em] text-[#0B1736] max-[420px]:text-[clamp(0.9rem,4.1vw,1.1rem)] min-[1150px]:text-xl 2xl:text-2xl">
                DOUTOR FRANCÊS
              </span>
              <span className="flex h-px w-9" aria-hidden="true">
                <span className="w-1/2 bg-[#315BE8]" />
                <span className="w-1/2 bg-[#C92F46]" />
              </span>
            </span>

      </Link>

          <nav className="hidden min-[1150px]:flex items-center gap-4 2xl:gap-7">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative group font-display text-lg 2xl:text-xl font-semibold whitespace-nowrap"
              >
                {link.name}

                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gold transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">

            <Link
              href="/matricula"
              className="hidden sm:block bg-navy text-white px-6 py-3 font-display text-xl font-semibold hover:bg-gold-dark transition-colors duration-300"
            >
              Matricule-se
            </Link>

            <button
              onClick={() => setOpen(!open)}
              className="min-[1150px]:hidden"
              aria-label="Abrir ou fechar menu"
              aria-expanded={open}
            >
              {open ? <X size={30} /> : <Menu size={30} />}
            </button>

          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden min-[1150px]:hidden bg-[#071b3d] text-white"
            >
              <div className="flex flex-col px-6 py-7 max-h-[75dvh] overflow-y-auto">
      <p className="text-[#d9b874] text-xs tracking-[0.18em] mb-5">
        EXPLORE O DOUTOR FRANCÊS
      </p>
                {links.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-2xl font-medium py-3 border-b border-white/10 hover:text-[#d9b874] transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}

                <Link
                  href="/matricula"
                  onClick={() => setOpen(false)}
                  className="bg-[#d9b874] text-[#071b3d] font-semibold text-center py-4 mt-6 rounded-sm"
                >
                  Matricule-se
                </Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

      </div>
    </header>
  );
}
