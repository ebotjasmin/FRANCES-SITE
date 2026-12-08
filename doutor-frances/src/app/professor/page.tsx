import CoFounder from "../../components/home/CoFounder";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "../../components/seo/JsonLd";

import {
  SITE_URL,
  PROFESSOR_ID,
  cofounder,
  breadcrumbs,
} from "../../lib/seo";

export const metadata = {
  title: "Sobre nós | Fundadores do Doutor Francês",
  description:
    "Conheça Prince e Jasmin Dalbergia Ebot, os fundadores e professores do Doutor Francês.",
  alternates: {
    canonical: "/professor/",
  },
  openGraph: {
    title: "Conheça os fundadores do Doutor Francês",
    description:
      "Dois fundadores, uma mesma paixão pelo ensino da língua francesa.",
    images: ["/images/professor/ceo.webp", "/images/professor/jasmin-cofundador.webp"],
  },
};

const journey = [
  {
    number: "01",
    title: "Minhas origens",
    subtitle: "Congo · Língua francesa",
    description:
      "Sou congolês e o francês faz parte da minha identidade, da minha cultura e da minha maneira de compreender o mundo.",
  },
  {
    number: "02",
    title: "Minha formação",
    subtitle: "Medicina · Brasil",
    description:
      "Minha formação em medicina no Brasil ampliou minha experiência com diferentes culturas e reforçou a importância da comunicação humana.",
  },
  {
    number: "03",
    title: "Minha missão",
    subtitle: "Doutor Francês · Educação",
    description:
      "Criei o Doutor Francês para aproximar meus alunos da língua francesa por meio de uma aprendizagem prática, personalizada e humana.",
  },
];

export default function ProfessorPage() {
  return (
    <main className="df-professor-page">

      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "AboutPage",
            url: `${SITE_URL}/professor/`,
            mainEntity: [
              { "@id": PROFESSOR_ID },
              { "@id": cofounder["@id"] },
            ],
          },
          cofounder,
          breadcrumbs([
            { name: "Início", url: SITE_URL + "/" },
            {
              name: "Sobre nós",
              url: SITE_URL + "/professor/",
            },
          ]),
        ],
      }} />

      <section className="df-professor-hero">

        <div className="df-professor-hero-grid">

          <div className="df-professor-intro">

            <p className="df-professor-label" lang="fr">
              LE FONDATEUR · DOUTOR FRANÇAIS
            </p>

            <h1>
              <span lang="fr">Bonjour,</span>
              <br />
              eu sou <em>Prince.</em>
            </h1>

            <p className="df-professor-subtitle">
              Professor nativo de francês, médico em
              formação no Brasil e fundador do
              Doutor Francês.
            </p>

            <div className="df-professor-line" />

            <p className="df-professor-mission">
              Meu objetivo é fazer você falar francês.
            </p>

            <Link
              href="/matricula"
              className="df-professor-button"
            >
              Aprenda francês comigo
              <ArrowUpRight size={20} />
            </Link>

          </div>

          <div className="df-professor-portrait">

            <Image
              src="/images/professor/ceo.webp"
              alt="Professor Prince, fundador do Doutor Francês"
              fill
              priority
              sizes="(max-width: 850px) 100vw, 50vw"
              className="object-cover object-center"
            />

            <div className="df-professor-caption">
              <strong>Prince</strong>
              <span>Fundador e CEO · Doutor Francês</span>
            </div>

          </div>

        </div>

      </section>

      <section className="df-professor-story">

        <header>
          <p className="df-professor-label" lang="fr">
            MON PARCOURS
          </p>

          <h2>
            Uma trajetória
            <br />
            <em>entre culturas.</em>
          </h2>
        </header>

        <div className="df-professor-story-grid">

          <div className="df-professor-second-photo">

            <Image
              src="/images/professor/fundador.webp"
              alt="Retrato profissional do professor Prince"
              fill
              sizes="(max-width: 850px) 100vw, 40vw"
              className="object-cover object-center"
            />

          </div>

          <div className="df-professor-timeline">

            {journey.map((item) => (
              <article key={item.number}>

                <span className="df-professor-number">
                  {item.number}
                </span>

                <div>
                  <p className="df-professor-period">
                    {item.subtitle}
                  </p>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>

              </article>
            ))}

          </div>

        </div>

      </section>

      <section className="df-professor-philosophy">

        <p className="df-professor-label" lang="fr">
          MA PHILOSOPHIE
        </p>

        <blockquote lang="fr">
          « Une langue, un monde de possibilités. »
        </blockquote>

        <p>
          Uma língua, um mundo de possibilidades.
        </p>

        <div className="df-professor-philosophy-text">
          Acredito que aprender francês é muito mais
          do que memorizar regras gramaticais.
          É descobrir uma nova maneira de se
          comunicar com o mundo.
        </div>

        <Link href="/#metodo">
          Conheça o Método DrF
          <ArrowUpRight size={18} />
        </Link>

      </section>

      <CoFounder />

      <section className="df-professor-cta">

        <p className="df-professor-label" lang="fr">
          VOTRE AVENIR
        </p>

        <h2 lang="fr">
          Votre aventure commence ici.
        </h2>

        <p>
          Dê o primeiro passo em direção à sua
          independência na língua francesa.
        </p>

        <div className="df-professor-actions">

          <Link href="/matricula">
            Começar a aprender francês
            <ArrowUpRight size={20} />
          </Link>

          <Link href="/teste-de-nivel">
            Descobrir meu nível
          </Link>

        </div>

      </section>

    </main>
  );
}
