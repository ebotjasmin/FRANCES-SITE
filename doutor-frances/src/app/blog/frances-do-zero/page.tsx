import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Como começar a falar francês do zero? | Doutor Francês",
  description: "Aprenda três frases para se apresentar em francês e pratique em voz alta.",
};

export default function ArtigoPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 lg:py-20">
      <Link href="/blog" className="underline underline-offset-4">
        ← Voltar ao blog
      </Link>

      <article className="mt-8">
        <h1 className="font-display text-5xl leading-none md:text-7xl">
          Como começar a falar francês do zero?
        </h1>
        <p className="mt-6 text-lg leading-relaxed">
          Comece com uma situação que você já conhece. Imagine que acabou de
          encontrar alguém e quer dizer seu nome, de onde vem e por que estuda
          francês.
        </p>

        <h2 className="mt-10 font-display text-4xl">Sua primeira apresentação</h2>
        <dl className="mt-5 space-y-4 border-l-2 border-gold pl-5">
          <div>
            <dt lang="fr" className="font-semibold">Bonjour, je m’appelle Ana.</dt>
            <dd>Olá, eu me chamo Ana.</dd>
          </div>
          <div>
            <dt lang="fr" className="font-semibold">Je viens du Brésil.</dt>
            <dd>Eu sou do Brasil.</dd>
          </div>
          <div>
            <dt lang="fr" className="font-semibold">
              J’apprends le français pour voyager.
            </dt>
            <dd>Estou aprendendo francês para viajar.</dd>
          </div>
        </dl>

        <h2 className="mt-10 font-display text-4xl">Agora fale sobre você</h2>
        <p className="mt-4 leading-relaxed">
          Troque Ana pelo seu nome. Se você estuda francês para trabalhar, use{" "}
          <em lang="fr">pour travailler</em>. Se quer estudar no exterior, use{" "}
          <em lang="fr">pour étudier à l’étranger</em>. Grave uma apresentação
          curta e tente repeti-la olhando apenas para três palavras-chave.
        </p>

        <Link
          href="/teste-de-nivel"
          className="mt-9 inline-flex bg-navy px-6 py-4 font-medium text-white hover:bg-gold-dark"
        >
          Fazer o teste de nível gratuito
        </Link>
      </article>
    </main>
  );
}
