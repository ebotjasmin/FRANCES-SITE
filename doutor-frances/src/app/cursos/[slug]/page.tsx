import JsonLd from "../../../components/seo/JsonLd";
import {
  SITE_URL,
  ORGANIZATION_ID,
  breadcrumbs,
} from "../../../lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  MessageCircle,
} from "lucide-react";

import { courses } from "../../../data/courses";
import { courseDetails } from "../../../data/courseDetails";
import { whatsappLink } from "../../../lib/whatsapp";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return courses.map((course) => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;

  const course = courses.find(
    (item) => item.slug === slug
  );

  if (!course) return {};

  return {
    title: `${course.title} | Doutor Francês`,
    description: course.description,
    alternates: {
      canonical: `/cursos/${course.slug}/`,
    },
    openGraph: {
      title: `${course.title} | Doutor Francês`,
      description: course.description,
      url: `/cursos/${course.slug}/`,
      images: [course.image],
      type: "website",
    },
  };
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;

  const course = courses.find(
    (item) => item.slug === slug
  );

  const details = courseDetails[slug];

  if (!course || !details) notFound();

  const whatsapp = whatsappLink(
    `Olá, professor! Vim pelo site Doutor Francês e tenho interesse no curso ${course.title}. Gostaria de conhecer os valores, horários e condições de matrícula.`
  );

  const related = courses
    .filter((item) => item.slug !== slug)
    .sort((a, b) =>
      Number(b.category === course.category) -
      Number(a.category === course.category)
    )
    .slice(0, 3);

  return (
    <main className="df-course-page">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Course",
            "@id": `${SITE_URL}/cursos/${course.slug}/#course`,
            name: course.title,
            description: course.description,
            url: `${SITE_URL}/cursos/${course.slug}/`,
            image: `${SITE_URL}${course.image}`,
            educationalLevel: course.level,
            provider: {
              "@id": ORGANIZATION_ID,
            },
            hasCourseInstance: {
              "@type": "CourseInstance",
              courseMode: "online",
            },
          },
          breadcrumbs([
            { name: "Início", url: SITE_URL + "/" },
            {
              name: course.title,
              url: `${SITE_URL}/cursos/${course.slug}/`,
            },
          ]),
        ],
      }} />


      <section className="df-course-hero">

        <Link
          href="/#formacoes"
          className="inline-flex items-center gap-3 py-7 hover:text-gold-dark"
        >
          <ArrowLeft size={18} />
          Voltar para os cursos
        </Link>

        <div className="df-course-hero-grid grid lg:grid-cols-2 gap-10 items-center pb-16">

          <div className="py-8 lg:pr-10">

            <p className="text-gold-dark uppercase tracking-[0.2em] text-sm mb-6">
              {course.category}
            </p>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.03] tracking-tight">
              {course.title}
            </h1>

            <p className="mt-7 text-xl leading-relaxed text-navy/80">
              {course.description}
            </p>

            <div className="flex flex-wrap gap-5 mt-8 py-5 border-y border-navy/20">
              <span>{course.level}</span>
              <span>•</span>
              <span>Online</span>
              <span>•</span>
              <span>Aulas ao vivo</span>
            </div>

            <div className="mt-9">

              {whatsapp ? (
                <a
                  href={`/matricula?curso=${course.slug}`}
                  className="df-course-cta inline-flex items-center gap-4 px-8 py-5"
                >
                  Quero me matricular
                  <MessageCircle size={22} />
                </a>
              ) : (
                <a
                  href="#programa"
                  className="inline-flex items-center gap-4 bg-navy text-white px-8 py-5"
                >
                  Conhecer o programa
                  <ArrowUpRight size={22} />
                </a>
              )}

            </div>

          </div>

          <div className="relative aspect-[4/3] lg:aspect-[5/4] overflow-hidden bg-navy">

            <Image
              src={course.image}
              alt={course.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-1000 hover:scale-105"
            />

          </div>

        </div>

      </section>

      <section className="bg-navy text-ivory">

        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-20 lg:py-28 grid lg:grid-cols-2 gap-16">

          <div>

            <p className="text-[#D9B874] uppercase tracking-[0.2em] text-sm mb-6">
              Perfil do aluno
            </p>

            <h2 className="font-display text-5xl lg:text-6xl">
              Para quem é
              <br />
              <em className="font-medium">
                este curso?
              </em>
            </h2>

            <p className="mt-7 text-lg leading-8 text-ivory/80 max-w-xl">
              {details.audience}
            </p>

          </div>

          <div>

            <h2 className="font-display text-4xl lg:text-5xl mb-7">
              O que você vai aprender
            </h2>

            {details.objectives.map((objective) => (

              <div
                key={objective}
                className="flex gap-5 items-center py-5 border-b border-ivory/20"
              >

                <Check
                  size={23}
                  className="text-[#D9B874] shrink-0"
                />

                <p className="text-lg">
                  {objective}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      <section
        id="programa"
        className="max-w-[1500px] mx-auto px-6 lg:px-12 py-20 lg:py-28"
      >

        <p className="text-gold-dark uppercase tracking-[0.2em] text-sm mb-6">
          Conteúdo programático
        </p>

        <h2 className="font-display text-5xl lg:text-7xl mb-14">
          Programa do <em>curso.</em>
        </h2>

        <div className="grid md:grid-cols-2 gap-x-16">

          {details.program.map((module, index) => (

            <div
              key={module}
              className="group flex items-center gap-7 py-7 border-t border-navy/25"
            >

              <span className="font-display text-4xl text-gold-dark">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="font-display text-2xl lg:text-3xl transition-transform duration-300 group-hover:translate-x-2">
                {module}
              </h3>

            </div>

          ))}

        </div>

      </section>

      <section className="bg-[#F0EBE1] px-6 py-20 text-center">

        <p className="text-gold-dark uppercase tracking-[0.2em] text-sm">
          Método DrF
        </p>

        <h2 className="font-display text-5xl lg:text-6xl mt-6">
          Aprenda com um professor nativo.
        </h2>

        <p className="max-w-2xl mx-auto mt-6 text-lg leading-8 text-navy/80">
          Aulas ao vivo, materiais didáticos e acompanhamento
          personalizado para desenvolver seu francês de acordo
          com seus objetivos.
        </p>

        {whatsapp && (

          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 mt-9 bg-navy text-white px-8 py-5 hover:bg-gold-dark transition-colors duration-300"
          >
            Falar com o professor
            <MessageCircle size={22} />
          </a>

        )}

      </section>


      <section className="df-course-benefits">
        <p className="df-course-eyebrow">A EXPERIÊNCIA DrF</p>
        <h2>Mais do que aprender francês.</h2>

        <div className="df-benefits-grid">
          {[
            ["01", "Professor nativo", "Aprenda com quem tem o francês como língua materna."],
            ["02", "Aulas ao vivo", "Interação direta com o professor durante as aulas."],
            ["03", "Material didático", "Conteúdos direcionados aos objetivos da formação."],
            ["04", "Acompanhamento", "Orientação durante o seu processo de aprendizagem."]
          ].map(([number, title, description]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="df-enrollment">
        <p className="df-course-eyebrow">MATRÍCULAS</p>
        <h2>Seu próximo passo começa aqui.</h2>
        <p>
          Conheça os horários, valores e condições disponíveis
          para a formação {course.title}.
        </p>

        <a
          href={`/matricula?curso=${course.slug}`}
          className="df-course-cta"
        >
          Consultar condições de matrícula
          <ArrowUpRight size={20} />
        </a>
      </section>

      <section className="df-course-faq">
        <p className="df-course-eyebrow">FAQ</p>
        <h2>Perguntas frequentes.</h2>

        {[
          ["As aulas são online?", "Sim. As aulas são realizadas online e ao vivo."],
          ["Qual é o nível indicado?", course.level],
          ["Quem ministra as aulas?", "Um professor nativo da língua francesa."],
          ["Qual é a duração do curso?", "Consulte a equipe para conhecer a duração e os horários disponíveis."],
          ["Quanto custa a formação?", "Entre em contato para consultar os valores e as condições de pagamento."],
          ["Como faço minha matrícula?", "Clique no botão de matrícula para conversar com nossa equipe."]
        ].map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>

      <section className="max-w-[1600px] mx-auto px-6 lg:px-10 py-20">

        <h2 className="font-display text-5xl lg:text-6xl mb-10">
          Conheça outros cursos
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {related.map((item) => (

            <Link
              key={item.id}
              href={`/cursos/${item.slug}`}
              className="group"
            >

              <div className="relative aspect-[16/10] overflow-hidden">

                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

              </div>

              <div className="flex items-center justify-between mt-5">

                <h3 className="font-display text-3xl">
                  {item.title}
                </h3>

                <ArrowUpRight size={23} />

              </div>

            </Link>

          ))}

        </div>

      </section>

    </main>
  );
}
