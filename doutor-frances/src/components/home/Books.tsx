import Link from "next/link";
import { whatsappLink } from "../../lib/whatsapp";

const livros = [
  {
    titulo: "Manual do Viajante",
    descricao: "Francês para pedir informações, fazer o check-in e conversar em restaurantes.",
    capa: "bg-navy text-ivory",
  },
  {
    titulo: "Francês no Bolso",
    descricao: "Expressões e vocabulário do cotidiano para consultar e praticar francês.",
    capa: "bg-[#E7D5AD] text-navy",
  },
];

export default function Books({ standalone = false }: { standalone?: boolean }) {
  const Titulo = standalone ? "h1" : "h2";

  return (
    <section id="livros" className="bg-[#F1EDE5]">
      <div className="mx-auto max-w-[1500px] px-6 py-16 lg:px-12 lg:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-navy/25 pb-5">
          <Titulo className="font-display text-5xl leading-none lg:text-7xl">
            {standalone ? "Loja Doutor Francês" : "Livros Doutor Francês"}
          </Titulo>
          {!standalone && (
            <Link href="/loja" className="underline underline-offset-4">
              Visitar a loja
            </Link>
          )}
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {livros.map((livro) => {
            const contato = whatsappLink(
              `Olá, professor! Vim pelo site Doutor Francês. Gostaria de saber o preço, o formato e como adquirir o livro ${livro.titulo}.`
            );

            return (
              <article key={livro.titulo} className="grid gap-5 sm:grid-cols-[9rem_1fr] sm:items-center">
                <div
                  aria-hidden="true"
                  className={`flex aspect-[3/4] w-36 flex-col justify-between border-l-4 border-gold p-4 shadow-md motion-safe:transition-transform motion-safe:hover:-translate-y-1 ${livro.capa}`}
                >
                  <span className="text-sm font-semibold">DrF</span>
                  <span className="font-display text-3xl leading-none">{livro.titulo}</span>
                  <span className="text-xs">Doutor Francês</span>
                </div>
                <div>
                  <h3 className="font-display text-4xl">{livro.titulo}</h3>
                  <p className="mt-3 leading-7 text-navy/80">{livro.descricao}</p>
                  {contato && (
                    <a
                      href={contato}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Consultar ${livro.titulo} pelo WhatsApp`}
                      className="mt-4 inline-flex min-h-11 items-center border-b border-navy font-medium hover:text-gold-dark"
                    >
                      Consultar pelo WhatsApp
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
