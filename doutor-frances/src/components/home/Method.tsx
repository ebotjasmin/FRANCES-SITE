"use client";

import { motion, useReducedMotion } from "framer-motion";

const pillars = [
  {
    number: "01",
    title: "Imersão",
    description:
      "Desde a primeira aula, você escuta e pratica o francês em situações do cotidiano, desenvolvendo sua compreensão de forma natural.",
  },
  {
    number: "02",
    title: "Conversação",
    description:
      "Aprenda a se apresentar, expressar opiniões e participar de conversas reais com mais confiança e autonomia.",
  },
  {
    number: "03",
    title: "Personalização",
    description:
      "Seu percurso de aprendizagem respeita seu nível, seu ritmo e seus objetivos pessoais, acadêmicos ou profissionais.",
  },
  {
    number: "04",
    title: "Acompanhamento",
    description:
      "Receba orientações, correções e materiais de apoio para continuar evoluindo também entre as aulas.",
  },
];

export default function Method() {
  const reduced = useReducedMotion();

  return (
    <section
      id="metodo"
      className="df-method bg-navy text-ivory overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-20 lg:py-28">

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-end"
        >

          <div>
            <div className="flex items-center gap-5 mb-7">

              <span className="w-12 h-px bg-gold" />

              <p className="uppercase tracking-[0.25em] text-sm text-[#D9B874]">
                Método DrF
              </p>

            </div>

            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl 2xl:text-8xl leading-[1.02] tracking-tight">

              Aprender francês
              <br />

              é{" "}

              <em className="font-medium italic text-[#D9B874]">
                viver o idioma.
              </em>

            </h2>
          </div>

          <div className="lg:pb-3">
            <p className="text-lg lg:text-xl leading-relaxed text-ivory/80 max-w-xl">

              No Doutor Francês, cada aula aproxima você das
              situações em que deseja usar o idioma. Com um
              professor nativo, você desenvolve a escuta, a fala,
              a leitura e a escrita de maneira integrada.

            </p>
          </div>

        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 mt-16 lg:mt-24 border-t border-ivory/25">

          {pillars.map((pillar, index) => (

            <motion.article
              key={pillar.number}
              initial={reduced ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: reduced ? 0 : index * 0.12,
              }}
              className="df-method-pillar group relative py-10 sm:px-6 xl:px-8 first:pl-0 border-b border-ivory/20 xl:border-b-0 xl:border-r xl:last:border-r-0"
            >

              <span className="absolute top-0 left-0 h-[2px] w-0 bg-gold transition-all duration-700 group-hover:w-full" />

              <span className="block font-display text-6xl lg:text-7xl font-medium text-[#D9B874] transition-transform duration-500 group-hover:-translate-y-2">

                {pillar.number}

              </span>

              <h3 className="font-display text-3xl lg:text-4xl mt-5 mb-4">

                {pillar.title}

              </h3>

              <p className="text-base leading-7 text-ivory/75">

                {pillar.description}

              </p>

            </motion.article>

          ))}

        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-10 pt-8 border-t border-ivory/25 flex flex-wrap items-center justify-between gap-6"
        >

          <p className="font-display text-2xl lg:text-3xl italic">

            Do primeiro bonjour à sua próxima conquista.

          </p>

          <a
            href="#cursos"
            className="inline-flex items-center gap-4 border border-[#D9B874] text-[#D9B874] px-7 py-4 hover:bg-[#D9B874] hover:text-navy transition-all duration-500"
          >

            Conheça nossos cursos

            <span className="text-xl">↗</span>

          </a>

        </motion.div>

      </div>

      <div className="mx-auto max-w-[1600px] px-6 pb-16 lg:px-12">
        <div className="grid gap-8 border-t border-white/25 pt-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <h3 id="exemplo-aula-drf" className="font-display text-4xl leading-tight text-white">
              Como é uma aula na prática?
            </h3>
            <p className="mt-4 text-ivory/80">
              Nesta atividade, você vai aprender a pedir um café e perguntar o preço em francês.
            </p>
          </div>

          <div className="df-method-example bg-white p-6 text-[#0B1736] sm:p-8">
            <blockquote className="border-l-2 border-[#C92F46] pl-4">
              <p lang="fr" className="font-display text-2xl font-semibold">
                « Bonjour, je voudrais un café, s’il vous plaît. »
              </p>
              <p className="mt-2">Olá, eu gostaria de um café, por favor.</p>
            </blockquote>

            <ol className="mt-6 list-decimal space-y-3 pl-5">
              <li>Ouça o diálogo e identifique como o cliente faz o pedido.</li>
              <li>Troque o café por outra bebida e pergunte o preço ao professor.</li>
              <li>Receba uma correção de pronúncia e repita o pedido com suas próprias palavras.</li>
            </ol>

            <a href="/materiais" className="mt-6 inline-block font-semibold underline underline-offset-4">
              Praticar com os materiais gratuitos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
