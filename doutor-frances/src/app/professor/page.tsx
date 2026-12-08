import Founder from "../../components/home/Founder";
import JsonLd from "../../components/seo/JsonLd";
import {
  SITE_URL,
  PROFESSOR_ID,
  breadcrumbs,
} from "../../lib/seo";

export const metadata = {
  title: "Professor Prince | Professor nativo de francês",
  description:
    "Conheça o professor Prince, nativo da língua francesa e fundador do Doutor Francês.",
  alternates: {
    canonical: "/professor/",
  },
  openGraph: {
    title: "Conheça o professor Prince",
    description:
      "Professor nativo de francês e fundador do Doutor Francês.",
    images: ["/images/professor/ceo.webp"],
  },
};

export default function ProfessorPage() {
  return (
    <main>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "ProfilePage",
            url: `${SITE_URL}/professor/`,
            mainEntity: {
              "@id": PROFESSOR_ID,
            },
          },
          breadcrumbs([
            { name: "Início", url: SITE_URL + "/" },
            {
              name: "Professor Prince",
              url: SITE_URL + "/professor/",
            },
          ]),
        ],
      }} />
      <Founder />
    </main>
  );
}
