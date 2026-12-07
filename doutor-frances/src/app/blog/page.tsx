import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog | Doutor Francês",
  description: "Dicas de francês para brasileiros, com exemplos e exercícios.",
};

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16 lg:py-24">
      <h1 className="font-display text-6xl leading-none md:text-8xl">
        Blog Doutor Francês
      </h1>
      <p className="mt-5 text-lg text-navy/75">
        Dicas de pronúncia, vocabulário e prática para quem estuda francês.
      </p>

      <article className="mt-12 border-y border-navy/25 py-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold-dark">
          Primeiros passos
        </p>
        <h2 className="mt-3 font-display text-4xl md:text-5xl">
          <Link href="/blog/frances-do-zero" className="hover:text-gold-dark">
            Como começar a falar francês do zero?
          </Link>
        </h2>
        <p className="mt-4 max-w-xl text-navy/75">
          Pratique uma apresentação de três frases e aprenda a adaptá-la à sua vida.
        </p>
        <Link
          href="/blog/frances-do-zero"
          className="mt-5 inline-block font-medium underline underline-offset-4"
        >
          Ler artigo
        </Link>
      </article>
    </main>
  );
}
