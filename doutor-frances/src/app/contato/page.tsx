import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowUpRight,
  MessageCircle,
  GraduationCap,
  BookOpen,
  Plus,
} from "lucide-react";

import {
  whatsappLink,
  messages,
} from "../../lib/whatsapp";

export const metadata: Metadata = {
  title: "Contato | Doutor Francês",
  description:
    "Fale com o professor Prince sobre cursos, horários e matrícula.",
  alternates: {
    canonical: "/contato/",
  },
};

const perguntas = [
  {
    pergunta: "Posso começar do zero?",
    resposta:
      "Sim. O Minicurso Acelerado apresenta os fundamentos do francês para quem está começando.",
  },
  {
    pergunta: "Como são as aulas?",
    resposta:
      "As aulas são online e ao vivo. Temos opções individuais, em grupo e formações para objetivos específicos.",
  },
  {
    pergunta: "Como escolher o curso certo?",
    resposta:
      "Faça o teste gratuito para ter uma estimativa inicial do seu nível. Você também pode contar seu objetivo ao professor para receber orientação.",
  },
  {
    pergunta: "Como faço minha matrícula?",
    resposta:
      "Preencha o formulário de pré-matrícula ou entre em contato pelo WhatsApp para consultar horários, valores e disponibilidade.",
  },
  {
    pergunta: "O teste de nível é gratuito?",
    resposta:
      "Sim. O teste é gratuito, não exige cadastro e apresenta uma estimativa inicial do seu nível de francês.",
  },
];

export default function ContatoPage() {
  const whatsapp = whatsappLink(messages.contact);

  return (
    <main className="df-contact-page">

      <section className="df-contact-hero">

        <p className="df-contact-label" lang="fr">
          CONTACT · DOUTOR FRANÇAIS
        </p>

        <h1 lang="fr">
          Parlons <em>ensemble.</em>
        </h1>

        <p className="df-contact-intro">
          Toda grande jornada começa com uma conversa.
          Estamos aqui para orientar você em cada etapa
          da sua aprendizagem.
        </p>

        <div
          className="df-contact-tricolor"
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
        </div>

      </section>

      <section className="df-contact-options">

        <header>
          <p className="df-contact-label" lang="fr">
            À VOTRE ÉCOUTE
          </p>

          <h2>Como podemos ajudar?</h2>
        </header>

        <div className="df-contact-grid">

          <article className="df-contact-card">

            <MessageCircle
              size={34}
              aria-hidden="true"
            />

            <h3>Fale conosco</h3>

            <p>
              Converse com o professor sobre seus
              objetivos, horários e condições das aulas.
            </p>

            <strong className="df-contact-phone">
              +55 (93) 99978-3017
            </strong>

            {whatsapp ? (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="df-contact-button"
              >
                Iniciar conversa
                <ArrowUpRight size={18} />
              </a>
            ) : (
              <p>
                Atendimento pelo WhatsApp
                temporariamente indisponível.
              </p>
            )}

          </article>

          <article className="df-contact-card">

            <GraduationCap
              size={34}
              aria-hidden="true"
            />

            <h3>Seja nosso aluno</h3>

            <p>
              Encontre a formação mais adequada
              ao seu perfil e dê o primeiro passo
              para aprender francês.
            </p>

            <Link
              href="/matricula"
              className="df-contact-button"
            >
              Fazer pré-matrícula
              <ArrowUpRight size={18} />
            </Link>

          </article>

          <article className="df-contact-card">

            <BookOpen
              size={34}
              aria-hidden="true"
            />

            <h3>Descubra seu nível</h3>

            <p>
              Avalie seus conhecimentos de francês
              e descubra por onde começar.
            </p>

            <Link
              href="/teste-de-nivel"
              className="df-contact-button"
            >
              Fazer teste gratuito
              <ArrowUpRight size={18} />
            </Link>

          </article>

        </div>

      </section>

      <section
        className="df-contact-faq"
        aria-labelledby="faq"
      >

        <div className="df-contact-faq-grid">

          <div>

            <p className="df-contact-label" lang="fr">
              QUESTIONS FRÉQUENTES
            </p>

            <h2 id="faq">
              Podemos esclarecer
              <br />
              <em>suas dúvidas.</em>
            </h2>

            <p className="df-contact-faq-description">
              Encontre respostas para as principais
              perguntas sobre nossas aulas,
              metodologia e matrículas.
            </p>

          </div>

          <div className="df-contact-questions">

            {perguntas.map(({ pergunta, resposta }) => (
              <details key={pergunta}>

                <summary>
                  <span>{pergunta}</span>

                  <Plus
                    size={20}
                    aria-hidden="true"
                  />
                </summary>

                <p>{resposta}</p>

              </details>
            ))}

          </div>

        </div>

      </section>

      <section className="df-contact-final">

        <p className="df-contact-label" lang="fr">
          DOUTOR FRANÇAIS
        </p>

        <h2 lang="fr">À très bientôt !</h2>

        <p>
          O francês pode abrir novas portas.
          Estamos prontos para acompanhar você.
        </p>

        <Link href="/#formacoes">
          Conheça nossas formações
          <ArrowUpRight size={18} />
        </Link>

      </section>

    </main>
  );
}
