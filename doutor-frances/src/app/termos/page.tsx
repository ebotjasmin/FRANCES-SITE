import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Termos de Uso | Doutor Francês",
};

export default function TermsPage() {
  return (
    <main className="df-legal-page">

      <p className="df-book-category">
        DOUTOR FRANÇAIS · INSTITUCIONAL
      </p>

      <h1>Termos de Uso</h1>

      <p>Última atualização: dezembro de 2026.</p>

      <section>
        <h2>1. A plataforma</h2>
        <p>
          O Doutor Francês oferece informações sobre cursos,
          materiais pedagógicos e serviços de ensino da
          língua francesa.
        </p>
      </section>

      <section>
        <h2>2. Matrículas</h2>
        <p>
          O formulário de pré-matrícula representa uma
          solicitação de atendimento e não confirma
          automaticamente a contratação de um curso.
        </p>
      </section>

      <section>
        <h2>3. Pagamentos e condições comerciais</h2>
        <p>
          Os valores, horários, modalidades, condições de
          pagamento e cancelamento devem ser informados
          antes da contratação, respeitando a legislação
          de defesa do consumidor.
        </p>
      </section>

      <section>
        <h2>4. Materiais pedagógicos</h2>
        <p>
          Os materiais disponibilizados destinam-se ao
          aprendizado. Sua reprodução comercial depende
          de autorização do titular dos direitos,
          ressalvadas as permissões legais.
        </p>
      </section>

      <section>
        <h2>5. Teste de nível</h2>
        <p>
          O teste gratuito possui caráter orientativo
          e não substitui certificações oficiais
          como TCF, DELF ou DALF.
        </p>
      </section>

      <section>
        <h2>6. Resultados de aprendizagem</h2>
        <p>
          A evolução depende de fatores individuais,
          frequência, dedicação e prática.
          Não existe garantia de aprovação em exames
          ou de fluência em prazo determinado.
        </p>
      </section>

      <section>
        <h2>7. Privacidade</h2>
        <p>
          Consulte nossa
          {" "}
          <Link href="/privacidade">
            Política de Privacidade
          </Link>
          {" "}
          para informações sobre dados pessoais.
        </p>
      </section>

      <section>
        <h2>8. Contato</h2>
        <p>WhatsApp oficial: +55 (93) 99978-3017.</p>
      </section>

      <Link href="/" className="df-book-link">
        Voltar ao início
      </Link>

    </main>
  );
}
