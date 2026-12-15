import Image from "next/image";
import { BookOpen, Plane } from "lucide-react";
import { books } from "../../data/books";

type Book = (typeof books)[number];

export default function BookCover({ book }: { book: Book }) {
  if (book.slug === "frances-no-bolso") {
    return (
      <Image
        src="/images/francais-no-bolso.png"
        alt=""
        width={640}
        height={640}
        className="df-bolso-cover"
      />
    );
  }

  const Icon = book.category === "Viagens" ? Plane : BookOpen;

  return (
    <div
      className="df-book-cover"
      style={{ backgroundColor: book.color }}
      aria-hidden="true"
    >
      <div className="df-book-edition">
        ÉDITIONS DrF
      </div>

      <div className="df-book-symbol">
        <Icon size={58} strokeWidth={1} />
      </div>

      <div>
        <h3>{book.title}</h3>
        <p>{book.subtitle}</p>
      </div>

      <div className="df-book-author">
        {book.author}
      </div>
    </div>
  );
}
