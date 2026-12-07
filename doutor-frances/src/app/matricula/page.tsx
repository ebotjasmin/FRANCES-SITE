import type { Metadata } from "next";
import { Suspense } from "react";
import EnrollmentForm from "./EnrollmentForm";

export const metadata: Metadata = {
  title: "Matrículas | Doutor Francês",
  description: "Comece sua jornada na língua francesa com o Doutor Francês.",
};

export default function MatriculaPage() {
  return (
    <main className="df-matricula">
      <section className="df-matricula-hero">
        <p>DOUTOR FRANCÊS — MATRÍCULAS</p>
        <h1>Votre avenir commence ici.</h1>
        <span>Seu futuro começa aqui.</span>
      </section>

      <Suspense fallback={<p>Carregando formulário...</p>}>
        <EnrollmentForm />
      </Suspense>
    </main>
  );
}
