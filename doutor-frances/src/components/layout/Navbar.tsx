"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { UserRound, Menu, X } from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

const links = [
  { name: "Início", href: "/" },
  { name: "Cursos", href: "/#escolha-seu-curso" },
  { name: "Método DrF", href: "/#metodo" },
  { name: "Sobre nós", href: "/professor/" },
  { name: "Materiais", href: "/materiais" },
  { name: "Loja", href: "/loja" },
  { name: "Teste de nível", href: "/#teste-de-nivel" },
  { name: "Blog", href: "/blog" },
  { name: "Contato", href: "/contato" },
];

export default function Navbar() {
  const student = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ivory">

      <div className="max-w-[1600px] mx-auto px-5 lg:px-10">

        <div className="flex items-center justify-between gap-4 h-20 lg:h-24 border-b border-navy">


          <Link
            href="/"
            aria-label="Doutor Francês — Início"
            className="flex min-w-0 flex-1 flex-col items-center justify-center min-[1440px]:flex-none min-[1440px]:items-start"
          >
            <span
              data-drf-wordmark
              className="font-display text-[clamp(1.8rem,6.5vw,3.8rem)] min-[1440px]:text-[2.3rem] 2xl:text-[3rem] font-semibold leading-none tracking-tight text-[#071B3D] whitespace-nowrap"
            >
              Doutor Francês
            </span>

            <span
              className="flex h-[2px] w-16 mt-2"
              aria-hidden="true"
            >
              <span className="w-1/3 bg-[#315BE8]" />
              <span className="w-1/3 bg-white" />
              <span className="w-1/3 bg-[#C92F46]" />
            </span>
          </Link>

          <nav className="hidden min-[1440px]:flex items-center gap-3 2xl:gap-5">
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

          <div className="df-actions flex shrink-0 items-center gap-4">
            <button className="df-student" aria-haspopup="dialog" aria-label="Área do aluno"
              onClick={() => { setOpen(false); student.current?.showModal(); }}>
              <UserRound size={19} aria-hidden />
              <span>Área do aluno</span>
            </button>
            <dialog ref={student} className="df-access" aria-labelledby="df-access-title">
              <form method="dialog"><button aria-label="Fechar"><X /></button></form>
              <h2 id="df-access-title">Área do aluno</h2>
              <p>Estamos preparando sua biblioteca digital. Para consultar a disponibilidade do Français no Bolso, fale com o professor Prince.</p>
              <Link href="/contato/" onClick={() => student.current?.close()}>Consultar disponibilidade →</Link>
            </dialog>

            <Link
              href="/matricula"
              className="hidden sm:block bg-navy text-white px-6 py-3 font-display text-xl font-semibold hover:bg-gold-dark transition-colors duration-300"
            >
              Matricule-se
            </Link>

            <button
              onClick={() => setOpen(!open)}
              className="min-[1440px]:hidden"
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
              className="absolute top-full left-0 right-0 overflow-hidden min-[1440px]:hidden bg-[#071b3d] text-white shadow-xl"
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
