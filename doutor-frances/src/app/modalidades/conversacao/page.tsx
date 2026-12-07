import Link from "next/link";

export const metadata = {
  title: "Aulas de conversação | Doutor Francês",
};

export default function ModalidadePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12 lg:py-20">
      <Link href="/#cursos" className="underline underline-offset-4">
        ← Voltar para os cursos
      </Link>

      <h1 className="mt-8 font-display text-5xl leading-none md:text-7xl">
        Aulas de conversação
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-navy/80">
        Pratique a fala e a escuta em situações em que você quer usar o francês.
      </p>

      <section className="mt-10 border-t border-navy/25 pt-6">
        <h2 className="font-display text-4xl">Como funciona</h2>
        <dl className="mt-6 divide-y divide-navy/20">
          <div className="py-5">
            <dt className="font-display text-3xl font-semibold">Conversas guiadas</dt>
            <dd className="mt-2 leading-relaxed text-navy/80">Participe de diálogos e discussões com temas adaptados ao seu nível.</dd>
          </div>
          <div className="py-5">
            <dt className="font-display text-3xl font-semibold">Situações do cotidiano</dt>
            <dd className="mt-2 leading-relaxed text-navy/80">Aprenda a fazer perguntas, contar experiências e expressar opiniões.</dd>
          </div>
          <div className="py-5">
            <dt className="font-display text-3xl font-semibold">Correção e pronúncia</dt>
            <dd className="mt-2 leading-relaxed text-navy/80">Receba orientações para falar com mais clareza e ampliar seu vocabulário.</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
