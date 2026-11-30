// JSON-LD builders for schema.org types used across the site.
// Every page renders its nodes with jsonLd(), which escapes "<" so a value can
// never close the surrounding <script> tag.

export const SITE_URL = "https://xn--bestenfitnessgertehersteller-lnc.de";
export const SITE_NAME = "bestenfitnessgerätehersteller.de";

export const ORG_ID = `${SITE_URL}/#organization`;
export const AUTHOR_PATH = "/autor/ben-heringhaus";
export const AUTHOR_ID = `${SITE_URL}${AUTHOR_PATH}#person`;

type Node = Record<string, unknown>;

export type Faq = { question: string; answer: string };
export type Crumb = { name: string; path: string };

/** The operator of this site, which is also one of the compared makers. */
export function organizationSchema(): Node {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Telju Fitness BeNeLux B.V.",
    alternateName: "Telju Fitness",
    url: "https://www.telju.de",
    email: "info@telju.de",
    foundingDate: "2023",
    founder: [
      { "@type": "Person", name: "Damian Stal" },
      { "@type": "Person", name: "Jan Willem van der Klis" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Havenkant 2",
      postalCode: "4781 AA",
      addressLocality: "Moerdijk",
      addressCountry: "NL",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "info@telju.de",
      availableLanguage: ["de", "nl", "en"],
      areaServed: ["DE", "AT", "CH", "NL", "BE", "LU"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "19:00",
      },
    },
    knowsAbout: ["Gewerbliche Fitnessgeräte", "Kraftgeräte", "Cardiogeräte", "Fitnessstudio-Planung"],
    sameAs: [
      "https://teljufitness.com",
      "https://www.linkedin.com/company/telju-deutschland/",
      "https://www.instagram.com/telju.de/",
      "https://www.youtube.com/channel/UCHVP_-wBSNlw_W86Ex8W-MQ",
    ],
  };
}

/** Ben Heringhaus, the author of every page on this site. */
export function personSchema(): Node {
  return {
    "@type": "Person",
    "@id": AUTHOR_ID,
    name: "Ben Heringhaus",
    alternateName: "Ben Powerhaus",
    url: `${SITE_URL}${AUTHOR_PATH}`,
    jobTitle: "CEO, Telju Fitness Deutschland",
    description:
      "CEO von Telju Fitness Deutschland, verantwortlich für Vertrieb und Markteinführung gewerblicher Fitnessgeräte in Deutschland, Österreich und der Schweiz.",
    worksFor: { "@type": "Organization", name: "Telju Fitness Deutschland", url: "https://www.telju.de" },
    knowsLanguage: ["de", "nl", "en"],
    knowsAbout: [
      "Gewerbliche Fitnessgeräte",
      "Kraftgeräte",
      "Fitnessstudio-Planung",
      "Hypertrophie-Training",
      "Fitnessgeräte-Leasing",
    ],
    sameAs: [
      "https://www.linkedin.com/in/ben-heringhaus-980675b9/",
      "https://www.instagram.com/ben_powerhaus/",
      "https://www.youtube.com/@benpowerhaus",
      "https://www.tiktok.com/@ben_powerhaus",
      "https://www.powerhaus.nl/over-mij/",
      "https://www.telju.de/ueber-uns/ben-heringhaus",
    ],
  };
}

/** Author page wrapper: a ProfilePage whose main entity is the Person node. */
export function profilePageSchema(dateModified: string): Node {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}${AUTHOR_PATH}`,
    inLanguage: "de-DE",
    dateModified,
    mainEntity: personSchema(),
  };
}

export function faqPageSchema(faqs: Faq[]): Node {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** Breadcrumb trail; the home crumb is added automatically. */
export function breadcrumbSchema(crumbs: Crumb[]): Node {
  const trail = [{ name: "Startseite", path: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path === "/" ? "" : c.path}`,
    })),
  };
}

export type PageSchemaInput = {
  /** "Article" (or a subtype such as "BlogPosting") for posts, "WebPage" for the money page. */
  type: "Article" | "BlogPosting" | "WebPage";
  headline: string;
  description?: string;
  path: string;
  /** ISO dates (YYYY-MM-DD). */
  datePublished: string;
  dateModified: string;
  image?: string;
};

/** Article or WebPage node for a content page, authored by Ben, published by the operator. */
export function contentPageSchema(p: PageSchemaInput): Node {
  const url = `${SITE_URL}${p.path}`;
  return {
    "@context": "https://schema.org",
    "@type": p.type,
    "@id": `${url}#${p.type === "WebPage" ? "webpage" : "article"}`,
    ...(p.type === "WebPage" ? { name: p.headline, url } : {}),
    headline: p.headline,
    ...(p.description ? { description: p.description } : {}),
    ...(p.image ? { image: `${SITE_URL}${p.image}` } : {}),
    inLanguage: "de-DE",
    datePublished: p.datePublished,
    dateModified: p.dateModified,
    author: { "@type": "Person", "@id": AUTHOR_ID, name: "Ben Heringhaus", url: `${SITE_URL}${AUTHOR_PATH}` },
    publisher: { "@type": "Organization", "@id": ORG_ID, name: "Telju Fitness BeNeLux B.V.", url: "https://www.telju.de" },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
}

/** Serialise nodes for a <script type="application/ld+json"> element. */
export function jsonLd(nodes: Node | Node[]): { __html: string } {
  return { __html: JSON.stringify(nodes).replace(/</g, "\\u003c") };
}
