"use client";

import { useState } from "react";
import { BookOpen, Search, GraduationCap } from "lucide-react";
import Link from "next/link";
import { materials } from "../../data/materials";

const levels = ["Todos", "A1", "A2", "B1", "B2", "C1", "C2"];

const categories = [
  "Todas",
  "Gramática",
  "Vocabulário",
  "Comunicação"
];

export default function Library() {
  const [level, setLevel] = useState("Todos");
  const [category, setCategory] = useState("Todas");
  const [search, setSearch] = useState("");

  function normalize(value: string) {
    return value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  const filtered = materials.filter((item) => {
    return (
      (level === "Todos" || item.level === level) &&
      (category === "Todas" || item.category === category) &&
      normalize(
        `${item.title} ${item.translation} ${item.category}`
      ).includes(normalize(search.trim()))
    );
  });

  return (
    <section className="df-library">

      <div className="df-library-filters">

        <div className="df-library-search">
          <Search size={22} />
          <input
            aria-label="Pesquisar materiais"
            placeholder="Pesquisar um conteúdo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="df-library-levels">
          {levels.map((item) => (
            <button
              key={item}
              aria-pressed={level === item}
              onClick={() => setLevel(item)}
              className={level === item ? "active" : ""}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="df-library-categories">
          {categories.map((item) => (
            <button
              key={item}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={category === item ? "active" : ""}
            >
              {item}
            </button>
          ))}
        </div>

      </div>

      <p className="df-library-count" aria-live="polite">
        {filtered.length} materiais encontrados
      </p>

      <div className="df-library-grid">

        {filtered.map((item) => (
          <article className="df-library-card" key={item.id}>

            <div className="df-library-card-top">
              <span>{item.level}</span>
              <BookOpen size={25} />
            </div>

            <p className="df-book-category">
              {item.category}
            </p>

            <h2 lang="fr">{item.title}</h2>
            <p>{item.translation}</p>

            <details>
              <summary>Estudar esta ficha</summary>

              <div className="df-library-lesson">

                {item.examples.map(([fr, pt]) => (
                  <div key={fr}>
                    <strong lang="fr">{fr}</strong>
                    <p>{pt}</p>
                  </div>
                ))}

                <div className="df-library-exercise">
                  <strong>À vous de jouer !</strong>
                  <p>{item.exercise}</p>

                  <details>
                    <summary>Conferir resposta</summary>
                    <p lang="fr">{item.answer}</p>
                  </details>
                </div>

              </div>
            </details>

          </article>
        ))}

      </div>

      {filtered.length === 0 && (
        <p>Nenhum material encontrado. Tente outra pesquisa.</p>
      )}

      <div className="df-library-cta">
        <GraduationCap size={42} />
        <h2>Envie de progresser ?</h2>
        <p>
          Aprenda francês com aulas ao vivo
          e acompanhamento personalizado.
        </p>
        <Link href="/matricula" className="df-book-link">
          Conhecer nossas aulas
        </Link>
      </div>

    </section>
  );
}
