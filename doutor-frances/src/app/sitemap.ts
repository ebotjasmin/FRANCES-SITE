import type { MetadataRoute } from "next";
import { courses } from "../data/courses";
import { books } from "../data/books";
import { articles } from "../data/articles";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://doutor-frances.pages.dev";

  const paths = [
    "/",
    "/professor/",
    "/contato/",
    "/matricula/",
    "/teste-de-nivel/",
    "/materiais/",
    "/loja/",
    "/blog/",
    "/privacidade/",
    "/termos/",
    "/modalidades/individual/",
    "/modalidades/em-grupo/",
    "/modalidades/conversacao/",
    ...courses.map((course) => `/cursos/${course.slug}/`),
    ...books.map((book) => `/loja/${book.slug}/`),
    ...articles.map((article) => `/blog/${article.slug}/`),
  ];

  return paths.map((path) => ({
    url: `${base}${path}`,
  }));
}
