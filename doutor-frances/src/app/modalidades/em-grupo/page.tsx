import Link from "next/link";

export const metadata = {
  title: "Aulas em grupo | Doutor Francês",
};

export default function ModalidadePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12 lg:py-20">
      <Link href="/#cursos" className="underline underline-offset-4">
        ← Voltar para os cursos
      </Link>

      <h1 className="mt-8 font-display text-5xl leading-none md:text-7xl">
        Aulas em grupo
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-navy/80">
        Estude com outros alunos e pratique francês em encontros ao vivo com o professor.
      </p>

      <section className="mt-10 border-t border-navy/25 pt-6">
        <h2 className="font-display text-4xl">Como funciona</h2>
        <dl className="mt-6 divide-y divide-navy/20">
          <div className="py-5">
            <dt className="font-display text-3xl font-semibold">Aulas ao vivo</dt>
            <dd className="mt-2 leading-relaxed text-navy/80">Participe de atividades guiadas e pratique francês com a turma.</dd>
          </div>
          <div className="py-5">
            <dt className="font-display text-3xl font-semibold">Gravações para revisão</dt>
            <dd className="mt-2 leading-relaxed text-navy/80">Reveja as aulas gravadas no seu ritmo e retome os pontos que ficaram mais difíceis.</dd>
          </div>
          <div className="py-5">
            <dt className="font-display text-3xl font-semibold">Acompanhamento do professor</dt>
            <dd className="mt-2 leading-relaxed text-navy/80">Receba orientações sobre o que praticar e acompanhe sua evolução ao longo do curso.</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
