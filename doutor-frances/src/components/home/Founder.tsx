"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Founder() {
  const reduced = useReducedMotion();

  return (
    <section id="fundador" className="df-founder">

      <div className="df-founder-grid">

        <motion.div
          initial={reduced ? false : { opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="df-founder-image"
        >

          <Image
            src="/images/professor/ceo.webp"
            alt="Professor Prince, fundador do Doutor Francês"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />

          <div className="df-founder-caption">
            Prince · Fundador e CEO
          </div>

        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="df-founder-content"
        >

          <span className="df-founder-label">
            CONHEÇA NOSSO FUNDADOR
          </span>

          <h2>
            Bonjour,
            <br />
            eu sou <em>Prince!</em>
          </h2>

          <p>
            Congolês, nativo da língua francesa,
            médico em formação no Brasil e fundador
            do Doutor Francês.
          </p>

          <p>
            Acredito que aprender francês é muito
            mais do que memorizar regras gramaticais.
            É descobrir uma nova maneira de se
            comunicar com o mundo.
          </p>

          <strong>
            Meu objetivo é fazer você falar francês.
          </strong>

          <Link
            href="/professor/#equipe"
            className="df-founder-button"
          >
            Conheça nossa equipe
            <ArrowUpRight size={20} />
          </Link>

        </motion.div>

      </div>

    </section>
  );
}
