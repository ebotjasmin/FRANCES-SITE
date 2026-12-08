import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade | Doutor Francês",
  description: "Saiba como o Doutor Francês trata seus dados pessoais.",
};

export default function PrivacyPage() {
  return (
    <main className="df-legal-page">

      <p className="df-book-category">
        DOUTOR FRANÇAIS · PRIVACIDADE
      </p>

      <h1>Política de Privacidade</h1>

      <p>Última atualização: dezembro de 2026.</p>

      <section>
        <h2>1. Sobre esta política</h2>
        <p>
          O Doutor Francês respeita a privacidade dos visitantes
          e busca tratar os dados pessoais de acordo com a
          Lei Geral de Proteção de Dados Pessoais (LGPD).
        </p>
      </section>

      <section>
        <h2>2. Dados pessoais</h2>
        <p>
          O formulário de pré-matrícula solicita nome,
          e-mail, telefone, formação desejada, nível de francês,
          disponibilidade e, opcionalmente, objetivos de aprendizagem.
        </p>
      </section>

      <section>
        <h2>3. Finalidade do tratamento</h2>
        <p>
          Os dados são utilizados para responder às solicitações,
          apresentar informações sobre cursos e orientar
          possíveis matrículas, inclusive em procedimentos
          preliminares à contratação solicitados pelo interessado.
        </p>
      </section>

      <section>
        <h2>4. Envio pelo WhatsApp</h2>
        <p>
          O formulário prepara uma mensagem com os dados
          preenchidos e direciona o visitante ao WhatsApp.
          O visitante deve confirmar o envio da mensagem.
          O formulário não utiliza banco de dados próprio.
        </p>
        <p>
          O WhatsApp possui sua própria política de privacidade.
          Evite informar dados sensíveis no formulário.
        </p>
      </section>

      <section>
        <h2>5. Hospedagem e serviços externos</h2>
        <p>
          O site utiliza o Cloudflare Pages para hospedagem.
          Serviços de infraestrutura podem processar informações
          técnicas necessárias ao funcionamento e à segurança.
          Serviços externos podem envolver tratamento internacional
          de dados.
        </p>
      </section>

      <section>
        <h2>6. Conservação dos dados</h2>
        <p>
          Os dados devem ser conservados pelo período necessário
          ao atendimento, à prestação dos serviços e ao cumprimento
          das obrigações legais aplicáveis.
        </p>
      </section>

      <section>
        <h2>7. Direitos dos titulares</h2>
        <p>
          O titular pode solicitar confirmação de tratamento,
          acesso, correção, eliminação quando aplicável,
          informações sobre compartilhamento e exercer os
          demais direitos previstos na LGPD.
        </p>
      </section>

      <section>
        <h2>8. Crianças e adolescentes</h2>
        <p>
          Solicitações de matrícula de menores de idade
          devem ser realizadas ou acompanhadas por seus
          responsáveis legais, observando o melhor interesse
          da criança ou do adolescente.
        </p>
      </section>

      <section>
        <h2>9. Contato</h2>
        <p>
          Para informações sobre privacidade e exercício
          dos seus direitos, entre em contato pelo WhatsApp
          oficial do Doutor Francês.
        </p>

        <a href="https://wa.me/5593999783017">
          +55 (93) 99978-3017
        </a>
      </section>


      <section>
        <h2>10. Cookies e Google Analytics</h2>
        <p>
          Mediante consentimento, também podemos identificar
          a origem das visitas por meio de parâmetros de
          campanhas de divulgação previamente autorizados,
          como Instagram, TikTok e outras redes sociais.
        </p>

        <p>
          Com sua autorização, utilizamos o Google Analytics 4
          para medir visitas, páginas acessadas e interações
          com os canais de atendimento.
        </p>
        <p>
          O serviço pode utilizar cookies, identificadores
          técnicos e informações sobre dispositivos e navegação,
          inclusive com tratamento internacional de dados.
          O rastreamento é opcional e depende do consentimento.
        </p>
        <p>
          Não enviamos intencionalmente ao Analytics nomes,
          telefones, e-mails ou informações preenchidas
          no formulário de pré-matrícula.
        </p>
        <p>
          Você pode aceitar, recusar ou alterar suas preferências
          pelo botão de cookies disponível no site.
          A recusa não impede o acesso aos conteúdos.
        </p>
        <p>
          Consulte também a{" "}
          <a href="https://policies.google.com/privacy"
             target="_blank" rel="noopener noreferrer">
            Política de Privacidade do Google
          </a>.
        </p>
      </section>

      <Link href="/" className="df-book-link">
        Voltar ao início
      </Link>

    </main>
  );
}
