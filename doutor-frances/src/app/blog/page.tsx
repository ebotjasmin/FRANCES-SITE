import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { articles } from "../../data/articles";

export const metadata: Metadata = {
  title: "Blog | Doutor Francês",
  description:
    "Aprenda francês com dicas de gramática, vocabulário, cultura e certificações.",
};

export default function BlogPage() {
  const featured = articles[0];

  return (
    <main className="df-blog-page">

      <section className="df-blog-hero">
        <p>LE JOURNAL · DOUTOR FRANÇAIS</p>
        <h1>Le plaisir d’apprendre.</h1>
        <span>Língua, cultura e descobertas.</span>
      </section>

      <div className="df-blog-container">

        <article className="df-blog-featured">

          <Link href={`/blog/${featured.slug}`}>
            <Image
              src={featured.image}
              alt={featured.title}
              width={1000}
              height={650}
            />
          </Link>

          <div className="df-blog-featured-content">
            <p className="df-book-category">
              EM DESTAQUE · {featured.category}
            </p>

            <h2>{featured.title}</h2>
            <p>{featured.description}</p>

            <Link
              href={`/blog/${featured.slug}`}
              className="df-book-link"
            >
              Ler artigo
              <ArrowUpRight size={20} />
            </Link>
          </div>

        </article>

        <h2 className="df-blog-section-title">
          Explore nossos artigos.
        </h2>

        <div className="df-blog-grid">

          {articles.slice(1).map((article) => (
            <article
              className="df-blog-card"
              key={article.slug}
            >
              <Link href={`/blog/${article.slug}`}>
                <Image
                  src={article.image}
                  alt={article.title}
                  width={700}
                  height={450}
                />
              </Link>

              <div className="df-blog-card-content">

                <p className="df-book-category">
                  {article.category}
                </p>

                <h2>
                  <Link href={`/blog/${article.slug}`}>
                    {article.title}
                  </Link>
                </h2>

                <p>{article.description}</p>

                <div className="df-blog-card-footer">
                  <span>
                    <Clock size={15} />
                    {article.readingTime}
                  </span>

                  <Link
                    href={`/blog/${article.slug}`}
                    aria-label={`Ler ${article.title}`}
                  >
                    <ArrowUpRight size={24} />
                  </Link>
                </div>

              </div>
            </article>
          ))}

        </div>

      </div>
    </main>
  );
}
