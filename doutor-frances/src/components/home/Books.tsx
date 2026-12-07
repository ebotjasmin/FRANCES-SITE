import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { books } from "../../data/books";
import BookCover from "../books/BookCover";

export default function Books({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const Titulo = standalone ? "h1" : "h2";

  return (
    <section id="livros" className="df-books-section">
      <div className="df-books-heading">

        <p className="df-course-eyebrow">
          COLLECTION DOUTOR FRANÇAIS
        </p>

        <Titulo>
          Le français à portée de main.
        </Titulo>

        <p>
          Descubra nossa coleção de materiais para
          aprender francês onde estiver.
        </p>

      </div>

      <div className="df-books-grid">
        {books.map((book) => (
          <article key={book.slug} className="df-book-card">

            <Link
              href={`/loja/${book.slug}`}
              className="df-book-visual"
              aria-label={`Conhecer ${book.title}`}
            >
              <BookCover book={book} />
            </Link>

            <div className="df-book-info">

              <span className="df-book-category">
                {book.category} · {book.level}
              </span>

              <h3>{book.title}</h3>

              <p>{book.description}</p>

              <Link
                href={`/loja/${book.slug}`}
                className="df-book-link"
              >
                Conhecer o livro
                <ArrowUpRight size={20} />
              </Link>

            </div>
          </article>
        ))}
      </div>

      {!standalone && (
        <div className="df-books-footer">
          <Link href="/loja" className="df-book-link">
            Explorar nossa loja
            <ArrowUpRight size={20} />
          </Link>
        </div>
      )}
    </section>
  );
}
