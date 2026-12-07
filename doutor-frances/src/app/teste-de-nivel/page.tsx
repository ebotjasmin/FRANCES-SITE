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

const extrasDrF = {
  "A1": [
    {
      "frase": "Nous ___ étudiants.",
      "pergunta": "Complete com o verbo être.",
      "opcoes": [
        "êtes",
        "sommes",
        "sont"
      ],
      "correta": 1,
      "explicacao": "Nous sommes é a forma correta."
    },
    {
      "frase": "J’ai ___ pomme.",
      "pergunta": "Escolha o artigo correto.",
      "opcoes": [
        "une",
        "un",
        "des"
      ],
      "correta": 0,
      "explicacao": "Pomme é um substantivo feminino."
    }
  ],
  "A2": [
    {
      "frase": "Demain, je ___ travailler.",
      "pergunta": "Complete com o futur proche.",
      "opcoes": [
        "vais",
        "suis",
        "ai"
      ],
      "correta": 0,
      "explicacao": "O futur proche é formado por aller + infinitivo."
    },
    {
      "frase": "Il reste du pain ? — Oui, il ___ reste.",
      "pergunta": "Escolha o pronome correto.",
      "opcoes": [
        "y",
        "le",
        "en"
      ],
      "correta": 2,
      "explicacao": "En substitui o complemento introduzido por du."
    }
  ],
  "B1": [
    {
      "frase": "C’est le livre ___ je t’ai parlé.",
      "pergunta": "Escolha o pronome relativo.",
      "opcoes": [
        "que",
        "dont",
        "où"
      ],
      "correta": 1,
      "explicacao": "Parler de exige o pronome dont."
    },
    {
      "frase": "Elle travaille depuis trois ans.",
      "pergunta": "O que significa depuis?",
      "opcoes": [
        "A ação continua há três anos.",
        "A ação terminou há três anos.",
        "A ação começará em três anos."
      ],
      "correta": 0,
      "explicacao": "Depuis indica aqui uma ação iniciada no passado que continua."
    }
  ],
  "B2": [
    {
      "frase": "Il est parti sans que personne ne le ___.",
      "pergunta": "Complete corretamente.",
      "opcoes": [
        "voit",
        "verra",
        "voie"
      ],
      "correta": 2,
      "explicacao": "Sans que exige o subjuntivo."
    },
    {
      "frase": "Faute de moyens, le projet a été abandonné.",
      "pergunta": "Qual é a causa do abandono?",
      "opcoes": [
        "A falta de recursos.",
        "O excesso de recursos.",
        "A falta de interesse do público."
      ],
      "correta": 0,
      "explicacao": "Faute de indica ausência ou insuficiência."
    }
  ],
  "C1": [
    {
      "frase": "Force est de constater que les résultats sont insuffisants.",
      "pergunta": "Qual é o sentido da expressão?",
      "opcoes": [
        "É impossível avaliar.",
        "É necessário reconhecer.",
        "É proibido concluir."
      ],
      "correta": 1,
      "explicacao": "Force est de constater exprime uma constatação incontornável."
    },
    {
      "frase": "Il s’en est fallu de peu que le projet échoue.",
      "pergunta": "O que aconteceu?",
      "opcoes": [
        "O projeto fracassou.",
        "O projeto nunca começou.",
        "O projeto quase fracassou."
      ],
      "correta": 2,
      "explicacao": "S’en falloir de peu indica que algo quase aconteceu."
    }
  ],
  "C2": [
    {
      "frase": "Il a beau multiplier les promesses, nul ne s’y fie.",
      "pergunta": "Qual interpretação é correta?",
      "opcoes": [
        "Apesar das promessas, ninguém confia nelas.",
        "Todos acreditam nas promessas.",
        "Ele deixou de fazer promessas."
      ],
      "correta": 0,
      "explicacao": "Avoir beau exprime uma concessão."
    },
    {
      "frase": "Peu s’en faut qu’on ne le tienne pour responsable.",
      "pergunta": "Qual é o sentido da frase?",
      "opcoes": [
        "Ele foi absolvido.",
        "Ele está perto de ser considerado responsável.",
        "Sua responsabilidade é impossível."
      ],
      "correta": 1,
      "explicacao": "Peu s’en faut exprime proximidade de uma situação."
    }
  ]
};

const perguntas = niveis.flatMap((nivel) =>
  [...testes[nivel], ...extrasDrF[nivel]].map((questao) => ({
    ...questao,
    nivel,
  }))
);

const descricoes = {
  A1: "Consigo me apresentar e usar expressões simples.",
  A2: "Consigo falar sobre minha rotina e resolver situações comuns.",
  B1: "Consigo contar experiências e explicar meus planos.",
  B2: "Consigo conversar com autonomia e defender opiniões.",
  C1: "Consigo usar o francês com flexibilidade em situações complexas.",
  C2: "Consigo compreender e expressar nuances com precisão.",
} satisfies Record<Nivel, string>;

export default function TesteDeNivelPage() {
  const [etapa, setEtapa] = useState(0);
  const [respostas, setRespostas] = useState<Record<number, number>>({});
  const [finalizado, setFinalizado] = useState(false);
  const [nivelEscolhido, setNivelEscolhido] = useState("");

  const atual = perguntas[etapa];
  const acertos = perguntas.filter((q, i) => respostas[i] === q.correta).length;

  const desempenho = niveis.map((nivel) => {
    const total = perguntas.filter(q => q.nivel === nivel).length;

    const corretas = perguntas.filter(
      (q, i) => q.nivel === nivel && respostas[i] === q.correta
    ).length;

    return {
      nivel,
      total,
      corretas,
      percentual: total ? Math.round(corretas / total * 100) : 0,
    };
  });

  let estimativa: Nivel | null = null;

  for (const item of desempenho) {
    if (item.percentual < 80) break;
    estimativa = item.nivel;
  }

  return (
    <main className="df-test-page mx-auto min-h-[65vh] max-w-3xl px-6 py-12 lg:py-20">
      <h1 className="font-display text-5xl leading-none md:text-7xl">
        {finalizado ? "Seu resultado" : "Teste seu francês"}
      </h1>

      {finalizado ? (
        <section className="mt-8">
          <p className="font-display text-3xl font-semibold text-gold-dark">
            {estimativa ? `Estimativa inicial · ${estimativa}` : "Sugestão inicial · Comece pelo A1"}
          </p>
          <p className="mt-3">Você acertou {acertos} de {perguntas.length} questões.</p>
          <p className="mt-2 text-navy/75">
            Esta avaliação contém 30 questões de leitura, vocabulário e gramática. O resultado é indicativo e não substitui uma certificação oficial.
          </p>


          <div className="df-test-report">
            <p className="df-course-eyebrow">DIAGNÓSTICO DrF</p>
            <h2>Seu desempenho por nível</h2>

            {desempenho.map((item) => (
              <div className="df-test-result" key={item.nivel}>
                <div className="df-test-result-label">
                  <strong>{item.nivel}</strong>
                  <span>{item.corretas}/{item.total} — {item.percentual}%</span>
                </div>
                <div className="df-test-track">
                  <div style={{ width: `${item.percentual}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="df-test-recommendation">
            <p className="df-course-eyebrow">SEU PRÓXIMO PASSO</p>
            <h2>Continue sua jornada.</h2>
            <p>
              {!estimativa
                ? "Recomendamos começar pelos fundamentos do francês."
                : "Desenvolva suas competências com uma formação adaptada ao seu nível e aos seus objetivos."}
            </p>
            <a
              href={`/matricula?curso=${!estimativa ? "minicurso-acelerado" : "individual"}`}
              className="df-course-cta"
            >
              Conhecer minha formação
            </a>
          </div>

          <fieldset className="mt-8">
            <legend className="mb-3 font-display text-3xl font-semibold">
              Qual nível melhor descreve seu francês hoje?
            </legend>
            {niveis.map((nivel) => (
              <label key={nivel} className="flex min-h-11 items-center gap-3">
                <input
                  type="radio"
                  name="nivel-escolhido"
                  checked={nivelEscolhido === nivel}
                  onChange={() => setNivelEscolhido(nivel)}
                  className="accent-navy"
                />
                <span><strong>{nivel}</strong> · {descricoes[nivel]}</span>
              </label>
            ))}
            <label className="flex min-h-11 items-center gap-3">
              <input
                type="radio"
                name="nivel-escolhido"
                checked={nivelEscolhido === "indefinido"}
                onChange={() => setNivelEscolhido("indefinido")}
                className="accent-navy"
              />
              Ainda não sei meu nível
            </label>
          </fieldset>

          <details className="mt-8 border-y border-navy/25 py-4">
            <summary className="cursor-pointer font-semibold">Ver correção comentada</summary>
            <ol className="mt-4 list-decimal space-y-4 pl-6">
              {perguntas.map((q, i) => (
                <li key={`${q.nivel}-${i}`}>
                  <p lang="fr" className="font-semibold">{q.frase}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                    {respostas[i] === q.correta ? (
                      <span className="font-semibold text-green-700">
                        <span aria-hidden="true">✓</span> Correta
                      </span>
                    ) : (
                      <span className="font-semibold text-red-700">
                        <span aria-hidden="true">✗</span> Incorreta
                      </span>
                    )}
                    <p>Sua resposta: {q.opcoes[respostas[i]]}</p>
                  </div>
                  <p>Resposta correta: {q.opcoes[q.correta]}</p>
                  <p className="text-navy/75">{q.explicacao}</p>
                </li>
              ))}
            </ol>
          </details>

          <button
            type="button"
            className="mt-6 underline underline-offset-4"
            onClick={() => {
              setEtapa(0);
              setRespostas({});
              setNivelEscolhido("");
              setFinalizado(false);
              window.scrollTo(0, 0);
            }}
          >
            Refazer teste
          </button>
        </section>
      ) : (
        <form
          className="mt-8"
          onSubmit={(evento) => {
            evento.preventDefault();
            if (respostas[etapa] === undefined) return;

            if (etapa === perguntas.length - 1) {
              setFinalizado(true);
              window.scrollTo(0, 0);
            } else {
              setEtapa(etapa + 1);
            }
          }}
        >
          <p aria-live="polite" className="mb-2 font-semibold text-gold-dark">
            {etapa + 1} de {perguntas.length}
          </p>
          <progress
            aria-label="Pergunta atual"
            value={etapa + 1}
            max={perguntas.length}
            className="mb-7 w-full accent-navy"
          />

          <fieldset key={etapa}>
            <legend className="mb-4">
              <span lang="fr" className="block font-display text-3xl font-semibold">
                {atual.frase}
              </span>
              <span className="mt-2 block">{atual.pergunta}</span>
            </legend>

            {atual.opcoes.map((opcao, i) => (
              <label key={opcao} className="flex min-h-12 cursor-pointer items-center gap-3 border-b border-navy/15 py-2">
                <input
                  type="radio"
                  name={"questao-" + etapa}
                  checked={respostas[etapa] === i}
                  onChange={() => setRespostas((r) => ({ ...r, [etapa]: i }))}
                  className="accent-navy"
                  required
                />
                {opcao}
              </label>
            ))}
          </fieldset>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            {etapa > 0 && (
              <button type="button" onClick={() => setEtapa(etapa - 1)}
                className="underline underline-offset-4">
                Voltar
              </button>
            )}
            <button
              type="submit"
              className="bg-navy px-6 py-3 font-medium text-white hover:bg-gold-dark"
            >
              {etapa === perguntas.length - 1 ? "Ver resultado" : "Próxima pergunta"}
            </button>
          </div>
        </form>
      )}
    </main>
  );
}
