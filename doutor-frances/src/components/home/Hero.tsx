"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

export default function Hero() {
  const [imageError, setImageError] = useState(false);
  const reduced = useReducedMotion();

  return (
    <section className="max-w-[1600px] mx-auto px-5 lg:px-10">

      <div className="grid grid-cols-1 md:grid-cols-[44%_56%] items-center border-b border-navy py-6">

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="py-8 md:pr-6 lg:pr-8"
        >

          <p className="font-display text-gold-dark font-bold uppercase tracking-[0.12em] text-sm lg:text-lg mb-7">
            Aulas de francês com professor nativo
          </p>

          <h1 className="font-display font-semibold text-[clamp(2.8rem,6.8vw,7.5rem)] leading-[0.94] tracking-[-0.045em]">
            O francês que
            <br />
            você vai{" "}
            <em className="font-medium italic">
              usar.
            </em>
          </h1>

          <p className="mt-7 text-lg lg:text-2xl leading-relaxed">
            Aulas ao vivo, do seu jeito e no seu ritmo.
          </p>

          <div className="flex flex-wrap items-center gap-7 mt-10">

            <Link
              href="#escolha-seu-curso"
              className="bg-navy text-white font-display text-xl lg:text-2xl font-semibold px-7 py-4 hover:bg-gold-dark hover:-translate-y-1 transition-all duration-300"
            >
              Conheça os cursos
            </Link>

            <Link
              href="#teste-de-nivel"
              className="font-display text-xl lg:text-2xl font-semibold border-b border-navy hover:text-gold-dark hover:border-gold-dark"
            >
              Teste seu nível
            </Link>

          </div>

        
          <Link
            href="/professor"
            className="mt-6 inline-block font-display text-xl underline underline-offset-4 hover:text-gold-dark"
          >
            Conheça o professor Prince
          </Link>
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative overflow-hidden bg-navy aspect-[4/3] md:aspect-auto md:h-full md:min-h-[380px] lg:min-h-[450px] 2xl:min-h-[520px]"
        >

          {!imageError ? (
            <Image
              src="/images/professor/ceo.webp"
              alt="Professor Prince, fundador do Doutor Francês"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 56vw"
              onError={() => setImageError(true)}
              className="object-cover object-center hover:scale-105 transition-transform duration-1000"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-8xl text-ivory/30">
                DrF
              </span>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent pt-24 pb-8 px-8 pointer-events-none">

            <p className="font-display text-white text-xl lg:text-2xl">
              <em>Prince</em> • Fundador e CEO
            </p>

          </div>

        </motion.div>

      </div>

    </section>
  );
}
