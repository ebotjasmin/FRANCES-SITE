import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, Check } from "lucide-react";
import { books } from "../../../data/books";
import BookCover from "../../../components/books/BookCover";
import { whatsappLink } from "../../../lib/whatsapp";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return books.map((book) => ({
    slug: book.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const book = books.find((item) => item.slug === slug);

  if (!book) return {};

  return {
    title: `${book.title} | Doutor Francês`,
    description: book.description,
  };
}

export default async function BookPage({ params }: Props) {
  const { slug } = await params;
  const book = books.find((item) => item.slug === slug);

  if (!book) notFound();

  const digital = slug === "frances-no-bolso";
  const whatsapp = whatsappLink(
    digital
      ? "Bonjour, professor Prince! Tenho interesse no Français no Bolso (A1 ao C2). Qual é o valor e quando o livro estará disponível?"
      : `Bonjour, professeur! Gostaria de saber mais sobre o livro ${book.title}, seu formato, preço e disponibilidade.`
  );

  return (
    <main className="df-book-page">

      <Link href="/loja" className="df-book-back">
        <ArrowLeft size={18} />
        Voltar à loja
      </Link>

      <section className="df-book-detail">

        <div className="df-book-detail-visual">
          <BookCover book={book} />
        </div>

        <div className="df-book-detail-info">

          <p className="df-course-eyebrow">
            ÉDITIONS DOUTOR FRANÇAIS
          </p>

          <h1>{book.title}</h1>

          <p className="df-book-subtitle">
            {book.subtitle}
          </p>

          <p>{book.description}</p>

          <div className="df-book-meta">
            <span>{book.level}</span>
            <span>{book.category}</span>
            {digital && <span>Compra única</span>}
          </div>

          <p>Autor: {book.author}</p>
          {digital && (
            <p className="df-bolso-status">
              <strong>Pré-lançamento</strong> · Consulte o valor e a data de lançamento pelo WhatsApp.
            </p>
          )}

          <a
            href={whatsapp || "/contato"}
            className="df-book-link"
          >
            Consultar disponibilidade
            <MessageCircle size={21} />
          </a>

        </div>

      </section>

      <section className="df-book-chapters">

        <p className="df-course-eyebrow">
          {digital ? "POR DENTRO DO LIVRO" : "CONTEÚDO PROPOSTO"}
        </p>

        <h2>{digital ? "Como você vai praticar" : "O que você vai aprender."}</h2>

        <div>
          {book.chapters.map((chapter) => (
            <article key={chapter}>
              <Check size={22} />
              {chapter}
            </article>
          ))}
        </div>

      </section>

      {digital && (
        <section className="df-bolso-guide" aria-labelledby="guia-livro">
          <h2 id="guia-livro">Como funciona o acesso?</h2>
          <details>
            <summary>Como vou receber o livro?</summary>
            <p>Após o lançamento e a confirmação do pagamento, você receberá um link individual para ativar o livro na Área do aluno.</p>
          </details>
          <details>
            <summary>Preciso começar pelo A1?</summary>
            <p>Se está começando, escolha o A1. Se já estuda francês, escolha o nível mais próximo do seu e avance capítulo por capítulo.</p>
          </details>
          <details>
            <summary>Preciso de internet para estudar?</summary>
            <p>Sim. Acesse a biblioteca pelo navegador do celular, tablet ou computador com conexão à internet.</p>
          </details>
          <details>
            <summary>Onde fica meu progresso?</summary>
            <p>O progresso fica vinculado à sua conta. Guarde o código de recuperação para retomar os estudos em outro aparelho.</p>
          </details>
        </section>
      )}
    </main>
  );
}
