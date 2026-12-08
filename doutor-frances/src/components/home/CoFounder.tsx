import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function CoFounder() {
  return (
    <section
      id="equipe"
      className="df-cofounder"
      aria-labelledby="cofounder-title"
    >
      <div className="df-cofounder-heading">
        <p lang="fr">LES FONDATEURS · DOUTOR FRANÇAIS</p>

        <h2 id="cofounder-title">
          Quem faz o <em>Doutor Francês.</em>
        </h2>
      </div>

      <div className="df-cofounder-grid">

        <figure className="df-cofounder-photo">
          <Image
            src="/images/professor/jasmin-cofundador.webp"
            alt="Jasmin Dalbergia Ebot, cofundador do Doutor Francês"
            width={1000}
            height={1333}
            sizes="(max-width: 850px) 100vw, 45vw"
          />

          <figcaption>
            <strong>Jasmin Dalbergia Ebot</strong>
            <span>Cofundador · Doutor Francês</span>
          </figcaption>
        </figure>

        <div className="df-cofounder-content">

          <p className="df-cofounder-label" lang="fr">
            LE COFONDATEUR
          </p>

          <h3>
            Bonjour,<br />
            eu sou <em>Jasmin.</em>
          </h3>

          <p className="df-cofounder-name">
            Jasmin Dalbergia Ebot
          </p>

          <div className="df-cofounder-credentials">
            <span>Cofundador do Doutor Francês</span>
            <span>Professor de francês</span>
            <span>Graduando em Engenharia da Computação</span>
          </div>

          <div className="df-cofounder-line" />

          <p>
            Sou professor de francês e graduando em Engenharia
            da Computação. Cofundei o Doutor Francês para ajudar
            brasileiros a aprender francês de forma prática e
            ganhar confiança para falar desde as primeiras aulas.
          </p>

          <p>
            Meu objetivo é que cada aluno consiga usar o francês
            no dia a dia, seja para viajar, estudar, trabalhar
            ou morar fora.
          </p>

          <Link
            href="/matricula/"
            className="df-cofounder-button"
          >
            Comece sua jornada
            <ArrowUpRight size={20} />
          </Link>

        </div>
      </div>

      <div className="df-cofounder-signature">
        <blockquote lang="fr">
          Deux fondateurs, une même passion.
        </blockquote>
        <p>Dois fundadores, uma mesma paixão.</p>
      </div>

    </section>
  );
}
