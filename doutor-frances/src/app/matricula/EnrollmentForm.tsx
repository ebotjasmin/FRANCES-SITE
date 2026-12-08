"use client";

import { trackEvent } from "../../lib/analytics";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { MessageCircle, CheckCircle } from "lucide-react";
import { courses } from "../../data/courses";
import { whatsappLink } from "../../lib/whatsapp";

const formations = [
  { slug: "individual", title: "Aulas individuais" },
  { slug: "em-grupo", title: "Aulas em grupo" },
  ...courses,
];

export default function EnrollmentForm() {
  const params = useSearchParams();
  const initialCourse = params.get("curso") || "";

  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const message = [
      "Bonjour, professeur!",
      "",
      "Gostaria de realizar minha pre-matricula no Doutor Frances.",
      "",
      "*DADOS DO ALUNO*",
      `Nome: ${data.get("nome")}`,
      `E-mail: ${data.get("email")}`,
      `WhatsApp: ${data.get("telefone")}`,
      "",
      "*FORMACAO DESEJADA*",
      `Curso: ${data.get("curso")}`,
      `Nivel: ${data.get("nivel")}`,
      `Disponibilidade: ${data.get("horario")}`,
      `Objetivo: ${data.get("objetivo") || "Nao informado"}`,
      "",
      "Gostaria de conhecer os valores e as condicoes de matricula."
    ].join("\n");

    const url = whatsappLink(message);

    if (!url) {
      setError("O WhatsApp esta temporariamente indisponivel.");
      return;
    }

    setError("");
    trackEvent("enrollment_request");
    window.location.href = url;
  }

  return (
    <section className="df-matricula-grid">

      <aside className="df-matricula-info">
        <p className="df-course-eyebrow">
          SUA JORNADA COMECA AGORA
        </p>

        <h2>Aprenda francês.<br />Transforme seu futuro.</h2>

        <p>
          Preencha o formulário para receber uma orientação
          personalizada sobre sua formação.
        </p>

        {[
          "Professor nativo",
          "Aulas online e ao vivo",
          "Material didático",
          "Acompanhamento personalizado",
          "Orientação para escolher seu curso"
        ].map((item) => (
          <div className="df-matricula-benefit" key={item}>
            <CheckCircle size={21} />
            <span>{item}</span>
          </div>
        ))}
      </aside>

      <form className="df-matricula-form" onSubmit={handleSubmit}>

        <h2>Pré-matrícula</h2>
        <p>Preencha seus dados para iniciar.</p>

        <label>
          Nome completo
          <input
            name="nome"
            autoComplete="name"
            placeholder="Seu nome completo"
            required
            maxLength={120}
          />
        </label>

        <label>
          E-mail
          <input
            name="email"
            type="email" maxLength={254}
            autoComplete="email"
            placeholder="Seu melhor e-mail"
            required
          />
        </label>

        <label>
          WhatsApp
          <input
            name="telefone"
            type="tel"
            autoComplete="tel"
            placeholder="+55 (00) 00000-0000"
            required
            minLength={8}
            maxLength={25}
          />
        </label>

        <label>
          Formação desejada
          <select
            name="curso"
            defaultValue={
              formations.find(
                (item) => item.slug === initialCourse
              )?.title || ""
            }
            required
          >
            <option value="" disabled>
              Escolha sua formação
            </option>

            {formations.map((item) => (
              <option key={item.slug} value={item.title}>
                {item.title}
              </option>
            ))}
          </select>
        </label>

        <label>
          Seu nível de francês
          <select name="nivel" required defaultValue="">
            <option value="" disabled>Selecione seu nível</option>
            <option>Nunca estudei francês</option>
            <option>Iniciante - A1/A2</option>
            <option>Intermediário - B1/B2</option>
            <option>Avançado - C1/C2</option>
            <option>Não sei meu nível</option>
          </select>
        </label>

        <label>
          Disponibilidade
          <select name="horario" required defaultValue="">
            <option value="" disabled>Escolha um período</option>
            <option>Manhã</option>
            <option>Tarde</option>
            <option>Noite</option>
            <option>Horário flexível</option>
          </select>
        </label>

        <label>
          Por que deseja aprender francês?
          <textarea
            name="objetivo"
            rows={4}
            maxLength={500}
            placeholder="Viagem, imigração, estudos, trabalho..."
          />
        </label>

        <label className="df-matricula-consent">
          <input type="checkbox" required />
          <span>
            Autorizo o envio dos dados preenchidos pelo
            WhatsApp para atendimento da minha solicitação.
            Consulte nossa{" "}
            <a href="/privacidade/" target="_blank"
               rel="noopener noreferrer"
               className="underline">
              Política de Privacidade
            </a>.
          </span>
        </label>

        <button type="submit">
          Solicitar matrícula
          <MessageCircle size={22} />
        </button>

        {error && <p role="alert">{error}</p>}

        <small>
          Você será direcionado ao WhatsApp para enviar
          sua solicitação. Nenhum pagamento será realizado
          nesta etapa.
        </small>

      </form>
    </section>
  );
}
