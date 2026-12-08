import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { whatsappLink, messages } from "../../lib/whatsapp";

const formations = [
  { label: "Nossos cursos", href: "/#formacoes" },
  { label: "Teste de nível", href: "/teste-de-nivel" },
  { label: "Método DrF", href: "/#metodo" },
  { label: "Matrículas", href: "/matricula" },
];

const universe = [
  { label: "Nosso fundador", href: "/professor" },
  { label: "Biblioteca digital", href: "/materiais" },
  { label: "Livraria", href: "/loja" },
  { label: "Le Journal", href: "/blog" },
  { label: "Perguntas frequentes", href: "/contato#faq" },
];

export default function Footer() {
  const whatsapp = whatsappLink(messages.contact);

  return (
    <footer className="df-footer">
      <div className="df-footer-container">

        <div className="df-footer-heading">

          <Link
            href="/"
            className="df-footer-brand"
            aria-label="Doutor Francês — Início"
          >
            Doutor <em>Francês</em>
          </Link>

          <div className="df-footer-tricolor" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <p className="df-footer-label">
            ÉCOLE DE LANGUE FRANÇAISE
          </p>

          <h2 lang="fr">
            Le français ouvre des portes.
          </h2>

          <p>
            Uma nova língua. Novas oportunidades.
          </p>

        </div>

        <div className="df-footer-grid">

          <div>
            <h3>Notre école</h3>

            <p className="df-footer-description">
              Aulas de francês ao vivo com professor nativo.
              Uma aprendizagem personalizada, prática e
              conectada aos seus objetivos.
            </p>

            <Link href="/professor" className="df-footer-discover">
              Conheça nossa história
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <nav aria-label="Formações">
            <h3>Formações</h3>

            <ul>
              {formations.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Universo Doutor Francês">
            <h3>Universo DrF</h3>

            <ul>
              {universe.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3>Parlons ensemble</h3>

            <p className="df-footer-description">
              Estamos à disposição para orientar
              seu percurso de aprendizagem.
            </p>

            <p className="df-footer-phone">
              +55 (93) 99978-3017
            </p>

            {whatsapp ? (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="df-footer-contact"
              >
                <MessageCircle size={19} />
                WhatsApp
                <ArrowUpRight size={17} />
              </a>
            ) : (
              <Link
                href="/contato"
                className="df-footer-contact"
              >
                Entre em contato
              </Link>
            )}
          </div>

        </div>

        <div className="df-footer-bottom">

          <p>
            © {new Date().getFullYear()} Doutor Francês.
            Todos os direitos reservados.
          </p>

          <nav aria-label="Informações legais">
            <Link href="/privacidade">
              Política de privacidade
            </Link>

            <Link href="/termos">
              Termos de uso
            </Link>
          </nav>

        </div>

      </div>
    </footer>
  );
}
