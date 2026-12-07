import Books from "../../components/home/Books";

export const metadata = {
  title: "Loja | Doutor Francês",
  description: "Conheça o Manual do Viajante e o Francês no Bolso.",
};

export default function LojaPage() {
  return (
    <main>
      <Books standalone />
    </main>
  );
}
