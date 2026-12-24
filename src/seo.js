import { site } from "./config/site";
import { privacy } from "./data/privacy";
import { normalizePath, resolveRoute, routePaths } from "./routes";

const homeMeta = {
  title: "Software y automatización en Colombia | Sevar Digital",
  description:
    "Desarrollo web, software a la medida, automatización de procesos y agentes de inteligencia artificial para empresas en Colombia. Diagnóstico gratuito.",
};

const organizationId = `${site.url}#organization`;

const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: site.name,
  url: site.url,
  logo: `${site.url}icons/sevar-icon-512.png`,
  slogan: site.slogan,
  description:
    "Empresa tecnológica colombiana de desarrollo de software, automatización e inteligencia artificial para empresas.",
  areaServed: "CO",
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

function buildStructuredData(service, url) {
  if (!service) return [organization, website];

  const crumbs = [
    { name: "Inicio", item: site.url },
    service.isIndustry
      ? { name: "Industrias", item: `${site.url}#industrias` }
      : { name: "Servicios", item: `${site.url}#servicios` },
    { name: service.title, item: url },
  ];

  return [
    organization,
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.title,
      serviceType: service.title,
      description: service.meta.description,
      url,
      provider: { "@id": organizationId },
      areaServed: { "@type": "Country", name: "Colombia" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        ...crumb,
      })),
    },
  ];
}

// Page-specific <head> tags. index.html holds the ones shared by every page.
export function renderHead(pathname) {
  const { page, isPrivacy } = resolveRoute(pathname);
  const current = isPrivacy ? privacy : page;
  const { title, description } = current ? current.meta : homeMeta;
  const url = absoluteUrl(current ? current.path : "/");
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": buildStructuredData(page, url),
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
