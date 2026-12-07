import type { Metadata } from "next";
import Link from "next/link";
import { whatsappLink, messages } from "../../lib/whatsapp";

export const metadata: Metadata = {
  title: "Contato | Doutor Francês",
  description: "Fale com o professor Prince sobre cursos, horários e matrícula.",
};

const perguntas = [
  {
    pergunta: "Posso começar do zero?",
    resposta: "Sim. O Minicurso Acelerado apresenta os fundamentos do francês para quem está começando.",
  },
  {
    pergunta: "Como são as aulas?",
    resposta: "As aulas são online e ao vivo. Temos opções individuais, em grupo e formações para objetivos específicos.",
  },
  {
    pergunta: "Como escolher o curso certo?",
    resposta: "Faça o teste gratuito para ter uma estimativa inicial do seu nível. Você também pode contar seu objetivo ao professor para receber orientação.",
  },
  {
    pergunta: "Como faço minha matrícula?",
    resposta: "Entre em contato pelo WhatsApp para consultar os horários, os valores e a disponibilidade do curso.",
  },
];

export default function ContatoPage() {
  const whatsapp = whatsappLink(messages.contact);

  return (
    <main className="mx-auto max-w-[1200px] px-6 py-16 lg:px-12 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <section>
          <h1 className="font-display text-5xl leading-none tracking-tight md:text-7xl">
            Fale com o professor Prince
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-navy/80">
            Conte por que você quer aprender francês. Podemos conversar sobre
            o curso mais adequado, horários e matrícula.
          </p>
          {whatsapp && (
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex bg-navy px-6 py-4 font-medium text-white transition-colors hover:bg-gold-dark"
            >
              Conversar pelo WhatsApp
            </a>
          )}
          <Link href="/teste-de-nivel" className="mt-5 block w-fit underline underline-offset-4">
            Fazer o teste de nível gratuito
          </Link>
        </section>

        <section aria-labelledby="faq">
          <h2 id="faq" className="mb-5 font-display text-4xl">Perguntas frequentes</h2>
          <div className="border-t border-navy/25">
            {perguntas.map(({ pergunta, resposta }) => (
              <details key={pergunta} className="border-b border-navy/25 py-4">
                <summary className="cursor-pointer font-medium hover:text-gold-dark">
                  {pergunta}
                </summary>
                <p className="mt-3 leading-relaxed text-navy/75">{resposta}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
