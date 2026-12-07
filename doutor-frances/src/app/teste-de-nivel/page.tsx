"use client";

import { useState } from "react";

type Questao = {
  frase: string;
  pergunta: string;
  opcoes: [string, string, string];
  correta: number;
  explicacao: string;
};

const testes = {
  A1: [
    {
      frase: "Bonjour, je ___ Ana.",
      pergunta: "Qual opção completa a apresentação?",
      opcoes: ["m’appelle", "t’appelles", "s’appelle"],
      correta: 0,
      explicacao: "Com je, usamos me, que vira m’ antes da vogal de appelle.",
    },
    {
      frase: "Nous ___ deux enfants.",
      pergunta: "Complete com o verbo avoir no presente.",
      opcoes: ["ont", "avons", "avez"],
      correta: 1,
      explicacao: "A forma de avoir com nous é avons.",
    },
    {
      frase: "Le cours commence à huit heures.",
      pergunta: "A que horas começa a aula?",
      opcoes: ["Às 7h", "Às 9h", "Às 8h"],
      correta: 2,
      explicacao: "Huit heures significa oito horas.",
    },
  ],
  A2: [
    {
      frase: "Hier, Léa ___ au marché.",
      pergunta: "Complete com o passé composé de aller.",
      opcoes: ["va", "est allée", "a allé"],
      correta: 1,
      explicacao: "Aller usa être no passé composé. Com Léa, o particípio é allée.",
    },
    {
      frase: "Tu vas à la bibliothèque ? — Oui, j’___ vais.",
      pergunta: "Qual pronome substitui à la bibliothèque?",
      opcoes: ["en", "lui", "y"],
      correta: 2,
      explicacao: "Y pode substituir um lugar introduzido por à.",
    },
    {
      frase: "La pharmacie est fermée le dimanche.",
      pergunta: "O que diz o aviso?",
      opcoes: [
        "A farmácia fecha aos domingos.",
        "A farmácia fecha às segundas.",
        "A farmácia só abre aos domingos.",
      ],
      correta: 0,
      explicacao: "Fermée significa fechada e dimanche significa domingo.",
    },
  ],
  B1: [
    {
      frase: "Quand j’étais enfant, je ___ au foot tous les samedis.",
      pergunta: "Qual forma expressa um hábito no passado?",
      opcoes: ["jouerai", "joue", "jouais"],
      correta: 2,
      explicacao: "Jouais está no imparfait, usado aqui para um hábito no passado.",
    },
    {
      frase: "Si j’avais plus de temps, je ___ davantage.",
      pergunta: "Qual forma completa a hipótese?",
      opcoes: ["lirais", "lis", "lirai"],
      correta: 0,
      explicacao: "Nesta estrutura, si + imparfait é seguido pelo conditionnel présent.",
    },
    {
      frase: "Le train a été annulé. Nous avons donc pris le bus.",
      pergunta: "Qual relação donc estabelece?",
      opcoes: ["Oposição", "Consequência", "Condição"],
      correta: 1,
      explicacao: "Pegar o ônibus foi consequência do cancelamento do trem.",
    },
  ],
  B2: [
    {
      frase: "Bien qu’il pleuve, la visite est maintenue.",
      pergunta: "O que a frase informa?",
      opcoes: [
        "A visita foi cancelada.",
        "A visita vai acontecer apesar da chuva.",
        "A visita depende de a chuva parar.",
      ],
      correta: 1,
      explicacao: "Bien que introduz uma concessão. A chuva não impede a visita.",
    },
    {
      frase: "C’est un sujet ___ nous avons souvent parlé.",
      pergunta: "Qual pronome relativo completa a frase?",
      opcoes: ["dont", "que", "où"],
      correta: 0,
      explicacao: "Parler de quelque chose pede de. O pronome dont retoma esse complemento.",
    },
    {
      frase: "Il faut que vous ___ ce formulaire avant vendredi.",
      pergunta: "Complete com o subjonctif présent de remplir.",
      opcoes: ["remplirez", "remplissiez-vous", "remplissiez"],
      correta: 2,
      explicacao: "Il faut que pede o subjuntivo. A forma com vous é remplissiez.",
    },
  ],
  C1: [
    {
      frase: "Encore faut-il que les mesures annoncées soient mises en œuvre.",
      pergunta: "Que ressalva o autor faz?",
      opcoes: [
        "As medidas ainda precisam ser colocadas em prática.",
        "As medidas já foram aplicadas.",
        "As medidas não deveriam ter sido anunciadas.",
      ],
      correta: 0,
      explicacao: "Encore faut-il que introduz uma condição que ainda precisa ser satisfeita.",
    },
    {
      frase: "Les résultats sont encourageants. Pour autant, il serait prématuré de conclure.",
      pergunta: "Qual é a função de pour autant?",
      opcoes: [
        "Repetir a conclusão anterior.",
        "Limitar a conclusão que se pode tirar dos resultados.",
        "Indicar que a conclusão já foi confirmada.",
      ],
      correta: 1,
      explicacao: "Pour autant introduz uma ressalva ao que poderia ser inferido da frase anterior.",
    },
    {
      frase: "Cette réforme, si ambitieuse soit-elle, ne résout pas le problème de fond.",
      pergunta: "Qual reformulação preserva o sentido?",
      opcoes: [
        "A reforma resolverá o problema se for suficientemente ambiciosa.",
        "A reforma é ambiciosa porque resolve o problema principal.",
        "Por mais ambiciosa que seja, a reforma não resolve o problema de fundo.",
      ],
      correta: 2,
      explicacao: "Si + adjetivo + subjuntivo com inversão exprime concessão.",
    },
  ],
  C2: [
    {
      frase: "Il n’est pas jusqu’à ses détracteurs qui ne saluent la précision du rapport.",
      pergunta: "Qual leitura preserva a ênfase da frase?",
      opcoes: [
        "Até os críticos elogiam a precisão do relatório.",
        "Só os apoiadores elogiam a precisão.",
        "Os críticos contestam a precisão do relatório.",
      ],
      correta: 0,
      explicacao: "A construção il n’est pas jusqu’à… qui ne tem o sentido enfático de até mesmo.",
    },
    {
      frase: "Sans aller jusqu’à récuser l’analyse, l’autrice en conteste les présupposés.",
      pergunta: "Qual é a posição da autora?",
      opcoes: [
        "Ela rejeita integralmente a análise.",
        "Ela questiona as premissas sem descartar a análise por completo.",
        "Ela aceita as premissas e discorda apenas do estilo.",
      ],
      correta: 1,
      explicacao: "Sans aller jusqu’à limita a crítica. O alvo são os pressupostos da análise.",
    },
    {
      frase: "Le projet a le mérite d’exister.",
      pergunta: "Numa resenha crítica cujo autor evita elogiar qualquer outro aspecto, o que a frase sugere?",
      opcoes: [
        "Uma recomendação entusiasmada.",
        "A certeza de que o projeto foi bem executado.",
        "Um elogio mínimo que pode sugerir reservas.",
      ],
      correta: 2,
      explicacao: "Nesse contexto, elogiar apenas a existência do projeto pode transmitir uma crítica implícita.",
    },
  ],
} satisfies Record<string, Questao[]>;

type Nivel = keyof typeof testes;
const niveis = Object.keys(testes) as Nivel[];


const perguntas = niveis.flatMap((nivel) =>
  testes[nivel].map((questao) => ({ ...questao, nivel }))
);


export default function TesteDeNivelPage() {
  const [respostas, setRespostas] = useState<Record<number, number>>({});
  const [finalizado, setFinalizado] = useState(false);

  const acertos = perguntas.filter(
    (questao, i) => respostas[i] === questao.correta
  ).length;

  let estimativa: Nivel | null = null;
  for (const nivel of niveis) {
    const acertosNoNivel = perguntas.filter(
      (questao, i) => questao.nivel === nivel && respostas[i] === questao.correta
    ).length;

    if (acertosNoNivel < 2) break;
    estimativa = nivel;
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12 lg:py-20">
      <h1 className="font-display text-5xl leading-none md:text-7xl">
        {finalizado ? "Seu resultado" : "Qual é o seu nível de francês?"}
      </h1>

      {finalizado ? (
        <section className="mt-8" aria-label="Resultado do teste">
          <p className="font-display text-4xl font-semibold text-gold-dark">
            {estimativa ? `Nível estimado ${estimativa}` : "Recomendação inicial A1"}
          </p>
          <p className="mt-3 text-lg">
            Você acertou {acertos} de {perguntas.length} questões.
          </p>
          <p className="mt-2 text-navy/75">
            A estimativa considera suas respostas de gramática e compreensão escrita.
          </p>

          <h2 className="mt-10 font-display text-3xl">Correção comentada</h2>
          <ol className="mt-4 list-decimal space-y-5 pl-6">
            {perguntas.map((questao, i) => (
              <li key={i} className="border-b border-navy/20 pb-5">
                <p lang="fr" className="font-semibold">{questao.frase}</p>
                <p>{questao.pergunta}</p>
                <p className="mt-2">Sua resposta: {questao.opcoes[respostas[i]]}</p>
                <p>Resposta correta: {questao.opcoes[questao.correta]}</p>
                <p className="mt-1 text-navy/75">{questao.explicacao}</p>
              </li>
            ))}
          </ol>

          <button
            type="button"
            onClick={() => {
              setRespostas({});
              setFinalizado(false);
              window.scrollTo(0, 0);
            }}
            className="mt-8 underline underline-offset-4"
          >
            Refazer teste
          </button>
        </section>
      ) : (
        <>
          <p className="mt-5 text-lg text-navy/80">
            Responda a {perguntas.length} questões e veja o resultado na hora.
          </p>

          <form
            className="mt-8"
            onSubmit={(evento) => {
              evento.preventDefault();
              if (Object.keys(respostas).length !== perguntas.length) return;
              setFinalizado(true);
              window.scrollTo(0, 0);
            }}
          >
            {perguntas.map((questao, i) => (
              <fieldset key={i} className="mb-6 border-b border-navy/20 pb-5">
                <legend className="mb-3">
                  <span className="block font-display text-2xl font-semibold">
                    {i + 1}. <span lang="fr">{questao.frase}</span>
                  </span>
                  <span>{questao.pergunta}</span>
                </legend>

                {questao.opcoes.map((opcao, j) => (
                  <label key={opcao} className="flex min-h-11 cursor-pointer items-center gap-3">
                    <input
                      type="radio"
                      name={`questao-${i}`}
                      checked={respostas[i] === j}
                      onChange={() => setRespostas((atuais) => ({ ...atuais, [i]: j }))}
                      className="accent-navy"
                      required
                    />
                    {opcao}
                  </label>
                ))}
              </fieldset>
            ))}

            <p aria-live="polite" className="mb-4 text-sm text-navy/75">
              {Object.keys(respostas).length} de {perguntas.length} respondidas
            </p>
            <button type="submit" className="bg-navy px-5 py-3 text-white hover:bg-gold-dark">
              Ver meu resultado
            </button>
          </form>
        </>
      )}
    </main>
  );
}
