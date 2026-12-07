import Link from "next/link";
import Image from "next/image";
import { whatsappLink, messages } from "../../lib/whatsapp";

const links = [
  { label: "Blog", href: "/blog" },
  { label: "Política de privacidade", href: "/privacidade" },
  { label: "Termos de uso", href: "/termos" },
  { label: "Cursos", href: "/#formacoes" },
  { label: "Conheça o professor", href: "/professor" },
  { label: "Materiais gratuitos", href: "/materiais" },
  { label: "Loja", href: "/loja" },
  { label: "Teste de nível", href: "/teste-de-nivel" },
  { label: "Perguntas frequentes", href: "/contato#faq" },
];

export default function Footer() {
  const whatsapp = whatsappLink(messages.contact);

  return (
    <footer className="bg-navy text-ivory">
      <div className="mx-auto max-w-[1500px] px-6 pt-12 pb-6 lg:px-12">
        <div className="grid gap-10 pb-10 md:grid-cols-3">
          <div>
            <Link href="/" className="font-display text-4xl font-semibold">
        <span className="relative inline-block h-[60px] w-[108px] shrink-0 overflow-hidden rounded-sm bg-white align-middle">
          <Image
            src="/images/logo/drf.webp"
            alt="Doutor Francês — Início"
            width={1254}
            height={1254}
            unoptimized
            className="absolute left-1/2 top-1/2 h-auto w-[146px] max-w-none -translate-x-1/2 -translate-y-1/2"
          />
        </span>
      </Link>
            <p className="mt-3 max-w-xs text-ivory/80">
              Aulas de francês ao vivo com o professor Prince.
            </p>
          </div>

          <nav aria-label="Links do rodapé">
            <p className="mb-4 font-semibold text-[#D9B874]">Explore o site</p>
            <ul className="space-y-3">
              {links.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="hover:text-[#D9B874]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-4 font-semibold text-[#D9B874]">Fale com o professor</p>
            {whatsapp ? (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex border border-[#D9B874] px-5 py-3 font-medium hover:bg-[#D9B874] hover:text-navy"
              >
                Conversar pelo WhatsApp
              </a>
            ) : (
              <Link href="/contato" className="underline underline-offset-4">
                Ver página de contato
              </Link>
            )}
          </div>
        </div>

        <p className="border-t border-ivory/25 pt-5 text-sm text-ivory/75">
          © 2026 Doutor Francês. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
