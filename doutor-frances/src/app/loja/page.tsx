import Books from "../../components/home/Books";

export const metadata = {
  title: "Loja | Doutor Francês",
  description: "Conheça o Manual do Viajante e o Français no Bolso, do A1 ao C2.",
};

export default function LojaPage() {
  return (
    <main>
      <Books standalone />
    </main>
  );
}
