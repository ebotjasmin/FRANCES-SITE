import { BookOpen, Plane } from "lucide-react";
import { books } from "../../data/books";

type Book = (typeof books)[number];

export default function BookCover({ book }: { book: Book }) {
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
