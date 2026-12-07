"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="df-landing">

      {!reduced && (
        <video
          className="df-landing-video"
          src="/videos/france.mp4"
          poster="/videos/france-poster.webp"
          preload="metadata"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
      )}

      <div className="df-landing-overlay" />

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="df-landing-content"
      >

        <p className="df-landing-label">
          AULAS DE FRANCÊS COM PROFESSOR NATIVO
        </p>

        <h1>
          O francês que
          <br />
          você vai <em>usar.</em>
        </h1>

        <p className="df-landing-description">
          Aulas ao vivo, do seu jeito e no seu ritmo.
        </p>

        <div className="df-landing-buttons">

          <Link
            href="#escolha-seu-curso"
            className="df-btn-primary"
          >
            Conheça os cursos
          </Link>

          <Link
            href="#teste-de-nivel"
            className="df-btn-secondary"
          >
            Teste seu nível
          </Link>

        </div>

      </motion.div>

      <Link
        href="#fundador"
        className="df-landing-scroll"
        aria-label="Conheça nosso fundador"
      >
        <ChevronDown size={32} />
      </Link>

    </section>
  );
}
