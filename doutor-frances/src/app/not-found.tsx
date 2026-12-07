import Link from "next/link";

export default function NotFound() {
  return (
    <main className="df-not-found">

      <p>DOUTOR FRANÇAIS</p>

      <strong>404</strong>

      <h1>Oups ! Vous êtes perdu ?</h1>

      <span>
        A página que você procura não foi encontrada.
      </span>

      <Link href="/">
        Voltar ao início
      </Link>

    </main>
  );
}
