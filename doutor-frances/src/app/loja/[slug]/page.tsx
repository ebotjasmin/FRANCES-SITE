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

  const whatsapp = whatsappLink(
    `Bonjour, professeur! Gostaria de saber mais sobre o livro ${book.title}, seu formato, preço e disponibilidade.`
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
          </div>

          <p>Autor: {book.author}</p>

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
          CONTEÚDO PROPOSTO
        </p>

        <h2>O que você vai aprender.</h2>

        <div>
          {book.chapters.map((chapter) => (
            <article key={chapter}>
              <Check size={22} />
              {chapter}
            </article>
          ))}
        </div>

      </section>

    </main>
  );
}
