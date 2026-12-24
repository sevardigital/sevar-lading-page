import { site } from "./config/site";
import { privacy } from "./data/privacy";
import { normalizePath, resolveRoute, routePaths } from "./routes";

const homeMeta = {
  title: "Software y automatización en Colombia | Sevar Digital",
  description:
    "Desarrollo web, software a la medida, automatización de procesos y inteligencia artificial para empresas en Medellín y toda Colombia.",
};

const organizationId = `${site.url}#organization`;

const areaServed = [
  { "@type": "City", name: "Medellín" },
  { "@type": "Country", name: "Colombia" },
];

const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: site.name,
  url: site.url,
  logo: `${site.url}icons/sevar-icon-512.png`,
  slogan: site.slogan,
  description:
    "Empresa tecnológica colombiana de desarrollo de software, automatización e inteligencia artificial para empresas.",
  areaServed,
  knowsAbout: [
    "Desarrollo de software",
    "Desarrollo de páginas web",
    "Automatización empresarial",
    "Inteligencia artificial",
  ],
  email: site.email,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: `+${site.whatsapp.number}`,
    email: site.email,
    areaServed: "CO",
    availableLanguage: "es",
  },
  sameAs: Object.values(site.social).filter(Boolean),
};

const website = {
  "@type": "WebSite",
  "@id": `${site.url}#website`,
  name: site.name,
  url: site.url,
  inLanguage: "es-CO",
  publisher: { "@id": organizationId },
};

const absoluteUrl = (path) => new URL(path, site.url).href;

const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function getCrumbs(service, url) {
  const parent = service.isIndustry
    ? { name: "Industrias", item: `${site.url}#industrias` }
    : { name: "Servicios", item: `${site.url}#servicios` };
  return [
    { name: "Inicio", item: site.url },
    ...(service.isLocal ? [] : [parent]),
    { name: service.title, item: url },
  ];
}

function buildStructuredData(service, url, { title, description }) {
  const webPage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "es-CO",
    isPartOf: { "@id": website["@id"] },
    about: { "@id": service ? `${url}#service` : organizationId },
  };
  if (!service) return [organization, website, webPage];

  return [
    organization,
    website,
    { ...webPage, breadcrumb: { "@id": `${url}#breadcrumb` } },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.title,
      serviceType: service.title,
      description: service.meta.description,
      url,
      provider: { "@id": organizationId },
      areaServed: service.isLocal ? areaServed[0] : areaServed,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: getCrumbs(service, url).map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        ...crumb,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: service.faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ];
}

// Page-specific <head> tags. index.html holds the ones shared by every page.
export function renderHead(pathname) {
  const { page, isPrivacy } = resolveRoute(pathname);
  const current = isPrivacy ? privacy : page;
  const meta = current ? current.meta : homeMeta;
  const { title, description } = meta;
  const url = absoluteUrl(current ? current.path : "/");
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": buildStructuredData(page, url, meta),
  }).replace(/</g, "\\u003c");

  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join("\n    ");
}

export function renderSitemap() {
  const urls = routePaths.map((path) => `  <url>\n    <loc>${absoluteUrl(normalizePath(path))}</loc>\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}
