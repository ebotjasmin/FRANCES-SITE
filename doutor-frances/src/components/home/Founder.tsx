"use client";

import { useState } from "react";
import Image from "next/image";
import { whatsappLink, messages } from "../../lib/whatsapp";

export default function Founder() {
  const [photoUnavailable, setPhotoUnavailable] = useState(false);
  const whatsapp = whatsappLink(messages.professor);

  return (
    <section id="professor" className="bg-[#F1EDE5]">
      <div className="mx-auto grid max-w-[1500px] items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:gap-20 lg:px-16 lg:py-24">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden bg-navy">
          {photoUnavailable ? (
            <div className="grid h-full place-items-center font-display text-7xl text-ivory/50">
              DrF
            </div>
          ) : (
            <Image
              src="/images/professor/fundador.webp"
              alt="Prince Dieuveille Lebo Dimina com o livro Francês Intensivo para Brasileiros"
              fill
              sizes="(max-width: 1023px) 100vw, 520px"
              className="object-cover object-top"
              onError={() => setPhotoUnavailable(true)}
            />
          )}
        </div>

        <div>
          <p className="mb-5 text-sm uppercase tracking-[0.2em] text-gold-dark">
            Conheça o fundador
          </p>
          <h2 lang="fr" className="font-display text-5xl leading-none md:text-7xl">
            Bonjour, <em className="text-gold-dark">je suis Prince.</em>
          </h2>

          <div className="mt-8 space-y-5 text-lg leading-8 text-navy/80">
            <p>
              Sou Prince Dieuveille Lebo Dimina, congolês, nativo de língua
              francesa e médico em formação no Brasil.
            </p>
            <p>
              Em 2021, aprendi português do zero em apenas <strong>quatro meses</strong>{" "}
              e conquistei uma vaga em uma universidade federal brasileira.
            </p>
            <p>
              Dessa experiência nasceu o Doutor Francês. Há quatro anos, ensino
              minha língua materna aos brasileiros com uma metodologia prática,
              intensiva e personalizada.
            </p>
            <p className="border-l-2 border-gold pl-5 font-display text-2xl font-semibold text-navy lg:text-3xl">
              Meu objetivo é simples: fazer você falar francês com confiança,
              naturalidade e autonomia.
            </p>
          </div>

          {whatsapp && (
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex bg-navy px-6 py-4 font-medium text-white transition-colors hover:bg-gold-dark"
            >
              Conversar com o professor
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
