export const SITE_URL = "https://doutor-frances.pages.dev";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const PROFESSOR_ID = `${SITE_URL}/professor/#person`;

export const COFOUNDER_ID = `${SITE_URL}/professor/#jasmin`;

export const organization = {
  "@type": "EducationalOrganization",
  "@id": ORGANIZATION_ID,
  name: "Doutor Francês",
  alternateName: "Doutor Français",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo/drf.webp`,
  description:
    "Escola de francês online com professor nativo, aulas ao vivo e metodologia personalizada.",
  founder: [
    { "@id": PROFESSOR_ID },
    { "@id": COFOUNDER_ID },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+5593999783017",
    contactType: "customer service",
    availableLanguage: ["Portuguese", "French"],
  },
};

export const professor = {
  "@type": "Person",
  "@id": PROFESSOR_ID,
  name: "Professor Prince",
  url: `${SITE_URL}/professor/`,
  image: `${SITE_URL}/images/professor/ceo.webp`,
  jobTitle: "Professor de francês e fundador",
  worksFor: {
    "@id": ORGANIZATION_ID,
  },
  knowsLanguage: ["French", "Portuguese"],
};

export const cofounder = {
  "@type": "Person",
  "@id": COFOUNDER_ID,
  name: "Jasmin Dalbergia Ebot",
  url: `${SITE_URL}/professor/#equipe`,
  image: `${SITE_URL}/images/professor/jasmin-cofundador.webp`,
  jobTitle: "Cofundador e professor de francês",
  description: "Graduando em Engenharia da Computação e professor de francês.",
  worksFor: {
    "@id": ORGANIZATION_ID,
  },
};

export const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Doutor Francês",
  alternateName: "DrF",
  url: SITE_URL,
  inLanguage: "pt-BR",
  publisher: {
    "@id": ORGANIZATION_ID,
  },
};

export function breadcrumbs(
  items: { name: string; url: string }[]
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
