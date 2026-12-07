import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Materiais gratuitos | Doutor Francês",
  description: "Estude francês com fichas bilíngues e exercícios corrigidos.",
};

const materiais = [
  {
    titulo: "Cumprimentar e se apresentar",
    exemplos: [
      ["Bonjour, je m’appelle Ana.", "Olá, eu me chamo Ana."],
      ["Enchanté !", "Prazer em conhecê-lo!"],
      ["Comment allez-vous ?", "Como você está?"],
    ],
    exercicio: "Como você diria em francês « Olá, eu me chamo Lucas »?",
    resposta: "Bonjour, je m’appelle Lucas.",
  },
  {
    titulo: "Pedir um café",
    exemplos: [
      ["Je voudrais un café, s’il vous plaît.", "Eu gostaria de um café, por favor."],
      ["C’est combien ?", "Quanto custa?"],
      ["L’addition, s’il vous plaît.", "A conta, por favor."],
    ],
    exercicio: "Como você pediria a conta em francês?",
    resposta: "L’addition, s’il vous plaît.",
  },
  {
    titulo: "Usar être, avoir e aller no presente",
    exemplos: [
      ["Je suis brésilien.", "Eu sou brasileiro."],
      ["J’ai vingt ans.", "Eu tenho vinte anos."],
      ["Je vais à l’école.", "Eu vou à escola."],
    ],
    exercicio: "Complete com a forma correta de avoir. « J’___ vingt ans. »",
    resposta: "J’ai vingt ans.",
  },
];

export default function MateriaisPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16 lg:px-12 lg:py-24">
      <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold-dark">
        Biblioteca DrF · Nível A1
      </p>

      <h1 className="font-display text-5xl leading-none tracking-tight md:text-7xl">
        Materiais gratuitos
      </h1>

      <p className="mt-5 max-w-xl text-lg leading-relaxed text-navy/75">
        Abra uma ficha, leia os exemplos em francês e tente resolver o exercício
        antes de conferir a resposta.
      </p>

      <div className="mt-10 border-t border-navy/25">
        {materiais.map((material) => (
          <details key={material.titulo} className="border-b border-navy/25 py-5">
            <summary className="cursor-pointer font-display text-3xl font-semibold hover:text-gold-dark">
              {material.titulo}
            </summary>

            <div className="mt-6 space-y-6 sm:pl-6">
              <dl className="space-y-4">
                {material.exemplos.map(([frances, portugues]) => (
                  <div key={frances}>
                    <dt lang="fr" className="font-semibold">{frances}</dt>
                    <dd className="mt-1 text-navy/75">{portugues}</dd>
                  </div>
                ))}
              </dl>

              <div className="border-l-2 border-gold pl-5">
                <p>{material.exercicio}</p>
                <details className="mt-3">
                  <summary className="cursor-pointer font-medium underline underline-offset-4">
                    Conferir resposta
                  </summary>
                  <p lang="fr" className="mt-2 font-semibold">{material.resposta}</p>
                </details>
              </div>
            </div>
          </details>
        ))}
      </div>
    </main>
  );
}
