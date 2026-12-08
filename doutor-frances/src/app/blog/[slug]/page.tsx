import JsonLd from "../../../components/seo/JsonLd";
import {
  SITE_URL,
  PROFESSOR_ID,
  ORGANIZATION_ID,
  breadcrumbs,
} from "../../../lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { articles } from "../../../data/articles";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) return {};

  return {
    title: `${article.title} | Doutor Francês`,
    description: article.description,
    alternates: {
      canonical: `/blog/${article.slug}/`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      images: [article.image],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) notFound();

  const url =
    `https://doutor-frances.pages.dev/blog/${article.slug}/`;

  const share =
    `https://wa.me/?text=${encodeURIComponent(
      `${article.title}\n${url}`
    )}`;

  return (
    <main className="df-article-page">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BlogPosting",
            "@id": url + "#article",
            headline: article.title,
            description: article.description,
            image: `${SITE_URL}${article.image}`,
            url: url,
            mainEntityOfPage: url,
            inLanguage: "pt-BR",
            author: {
              "@id": PROFESSOR_ID,
            },
            publisher: {
              "@id": ORGANIZATION_ID,
            },
            articleSection: article.category,
          },
          breadcrumbs([
            { name: "Início", url: SITE_URL + "/" },
            { name: "Blog", url: SITE_URL + "/blog/" },
            { name: article.title, url: url },
          ]),
        ],
      }} />


      <article className="df-article">

        <Link href="/blog" className="df-book-back">
          <ArrowLeft size={18} />
          Voltar ao blog
        </Link>

        <header className="df-article-header">

          <p className="df-book-category">
            {article.category} · {article.level}
          </p>

          <h1>{article.title}</h1>
          <p>{article.description}</p>

          <div className="df-article-author">
            <Image
              src="/images/professor/ceo.webp"
              alt="Professor Prince"
              width={55}
              height={55}
            />

            <div>
              <strong>Professor Prince</strong>
              <span>
                Doutor Francês ·
                <Clock size={14} />
                {article.readingTime}
              </span>
            </div>
          </div>

        </header>

        <Image
          className="df-article-image"
          src={article.image}
          alt={article.title}
          width={1200}
          height={700}
        />

        <div className="df-article-content">
          {article.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>

              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>

        <a
          href={share}
          target="_blank"
          rel="noopener noreferrer"
          className="df-book-link"
        >
          Compartilhar no WhatsApp
        </a>

        <div className="df-library-cta">
          <h2>Et si on parlait français ?</h2>
          <p>Descubra seu nível de francês gratuitamente.</p>

          <Link
            href="/teste-de-nivel"
            className="df-book-link"
          >
            Fazer meu teste de nível
          </Link>
        </div>

      </article>
    </main>
  );
}
