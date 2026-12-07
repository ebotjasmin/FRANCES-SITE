import type { Metadata } from "next";
import Library from "./Library";

export const metadata: Metadata = {
  title: "Biblioteca gratuita | Doutor Francês",
  description:
    "Aprenda francês com fichas bilíngues, vocabulário e exercícios gratuitos.",
};

export default function MateriaisPage() {
  return (
    <main className="df-library-page">

      <section className="df-matricula-hero">

        <p>BIBLIOTHÈQUE DOUTOR FRANÇAIS</p>

        <h1>Apprendre. Pratiquer. Progresser.</h1>

        <span>
          Seu espaço gratuito para aprender francês.
        </span>

      </section>

      <Library />

    </main>
  );
}
