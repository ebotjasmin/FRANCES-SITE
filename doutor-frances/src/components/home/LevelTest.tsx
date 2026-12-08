"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const levels = [
  {
    level: "A1",
    name: "Iniciante",
    description:
      "Você consegue se apresentar, cumprimentar pessoas e compreender expressões simples do cotidiano.",
    example: "Bonjour, je m’appelle Lucas.",
  },
  {
    level: "A2",
    name: "Básico",
    description:
      "Você consegue conversar sobre sua rotina, fazer compras, pedir informações e falar sobre sua família.",
    example: "Le week-end, je vais souvent au cinéma.",
  },
  {
    level: "B1",
    name: "Intermediário",
    description:
      "Você consegue contar experiências, explicar seus planos e se comunicar durante viagens.",
    example: "Si j’avais le temps, je voyagerais davantage.",
  },
  {
    level: "B2",
    name: "Intermediário avançado",
    description:
      "Você consegue participar de debates, defender opiniões e conversar com espontaneidade sobre diversos assuntos.",
    example: "Je comprends votre point de vue, mais je ne le partage pas entièrement.",
  },
  {
    level: "C1",
    name: "Avançado",
    description:
      "Você utiliza o francês com flexibilidade em ambientes acadêmicos, profissionais e sociais.",
    example: "Il convient de prendre en compte les enjeux de cette décision.",
  },
  {
    level: "C2",
    name: "Domínio",
    description:
      "Você compreende conteúdos complexos e se expressa com precisão, naturalidade e riqueza de nuances.",
    example: "Encore faut-il que cette initiative porte ses fruits à long terme.",
  },
];

export default function LevelTest() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  return (
    <section
      id="teste-de-nivel"
      className="df-level-home max-w-[1500px] mx-auto px-6 lg:px-16 py-20 lg:py-32"
    >

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >

        <p className="uppercase tracking-[0.25em] text-gold-dark text-sm mb-6">
          Teste de nível gratuito
        </p>

        <h2 className="font-display text-5xl md:text-6xl lg:text-8xl leading-tight tracking-tight">
          Qual é o seu nível de{" "}
          <em className="font-medium italic">
            francês?
          </em>
        </h2>

        <p className="text-navy/75 mt-6 text-lg max-w-2xl mx-auto">
          Explore os seis níveis do Quadro Europeu Comum
          de Referência para Línguas e descubra qual deles
          mais se aproxima do seu momento.
        </p>

      </motion.div>

      <div className="max-w-5xl mx-auto mt-16 lg:mt-24">

        <div className="relative">

          <div className="absolute top-1/2 left-[8.333%] right-[8.333%] h-px bg-navy/25" />

          <div className="absolute top-1/2 left-[8.333%] right-[8.333%]">

            <motion.div
              className="h-[2px] bg-gold"
              initial={false}
              animate={{
                width: `${(active / (levels.length - 1)) * 100}%`,
              }}
              transition={{
                duration: reduced ? 0 : 0.6,
                ease: "easeInOut",
              }}
            />

          </div>

          <div className="relative grid grid-cols-6">

            {levels.map((item, index) => (

              <div
                key={item.level}
                className="flex justify-center"
              >

                <button
                  onClick={() => setActive(index)}
                  aria-pressed={active === index}
                  aria-label={`${item.level} - ${item.name}`}
                  className={`
                    relative flex items-center justify-center
                    w-10 h-10 sm:w-16 sm:h-16 lg:w-20 lg:h-20
                    rounded-full border
                    font-display font-semibold
                    text-lg sm:text-2xl lg:text-3xl
                    transition-all duration-500
                    ${
                      active === index
                        ? "bg-navy text-white border-navy scale-110"
                        : "bg-ivory text-navy border-navy/30 hover:border-gold hover:text-gold-dark"
                    }
                  `}
                >
                  {item.level}
                </button>

              </div>

            ))}

          </div>
        </div>

        <div className="df-level-description min-h-[290px] mt-12 text-center">

          <AnimatePresence mode="wait">

            <motion.div
              key={active}
              initial={reduced ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: reduced ? 0 : 0.3 }}
            >

              <h3 className="font-display text-4xl lg:text-5xl">

                <span className="text-gold-dark">
                  {levels[active].level}
                </span>

                {" — "}

                {levels[active].name}

              </h3>

              <p className="max-w-2xl mx-auto mt-5 text-lg text-navy/80 leading-relaxed">
                {levels[active].description}
              </p>

              <p
                lang="fr"
                className="font-display italic text-2xl lg:text-3xl mt-7 text-gold-dark"
              >
                « {levels[active].example} »
              </p>

            </motion.div>

          </AnimatePresence>

        </div>

        <div className="flex flex-col items-center gap-5">

          <Link
            href="/teste-de-nivel"
            className="group inline-flex items-center gap-5 bg-navy text-white px-8 py-5 hover:bg-gold-dark transition-all duration-500"
          >

            Fazer meu teste gratuito

            <ArrowUpRight
              size={22}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />

          </Link>

          <p className="text-sm text-navy/60">
            Gratuito • Sem cadastro • Resultado imediato
          </p>

        </div>

      </div>

    </section>
  );
}
